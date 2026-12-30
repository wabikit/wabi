import { computed, h, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { part } from "../lib/part"
import { classes, type Selection } from "../lib/recipe"
import { computeStack } from "../lib/toast-stack"

const r = recipes.toast
const SWIPE_THRESHOLD = 80
const EXIT_MS = 350

export interface ToastOptions {
  title: string
  description?: string
  appearance?: Selection<typeof r.root>["appearance"]
  /** Milliseconds; 0 keeps it until dismissed. */
  duration?: number
  /** `id` of the <Toaster> to use, when there are several. */
  toaster?: string
}
type ToastRecord = ToastOptions & { duration: number; toaster: string; key: number; closing: boolean }

const DEFAULT_TOASTER = "wabi-toaster"
const toasts = shallowRef<ToastRecord[]>([])
let nextKey = 0

const remove = (key: number) => { toasts.value = toasts.value.filter((t) => t.key !== key) }
const dismiss = (key: number) => {
  const record = toasts.value.find((t) => t.key === key)
  if (!record || record.closing) return
  toasts.value = toasts.value.map((t) => (t.key === key ? { ...t, closing: true } : t))
  setTimeout(() => remove(key), EXIT_MS)
}

/** Shows a notification in the page's <Toaster> and returns a function that dismisses it. Browser only. */
export function toast(options: ToastOptions | string): () => void {
  const given = typeof options === "string" ? { title: options } : options
  const key = nextKey++
  toasts.value = [...toasts.value, { duration: 5000, toaster: DEFAULT_TOASTER, ...given, key, closing: false }]
  return () => dismiss(key)
}

type Layout = ReturnType<typeof computeStack>[number]

const ToastItem = part("Toast", "li", {
  props: {
    record: { type: Object as PropType<ToastRecord>, required: true as const },
    layout: { type: Object as PropType<Layout>, required: true as const },
    held: Boolean, fromTop: Boolean,
  },
  emits: { height: (_height: number) => true },
  setup(props, { emit }) {
    const el = ref<HTMLElement>()
    const entered = ref(false)
    const swipe = ref<number>()
    const thrown = ref<number>()
    const open = computed(() => entered.value && !props.record.closing)

    let remaining = props.record.duration
    let startedAt = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const pause = () => {
      if (!timer) return
      clearTimeout(timer)
      timer = undefined
      remaining -= Date.now() - startedAt
    }
    watch(() => open.value && !props.held && !props.layout.hidden, (running) => {
      pause()
      if (!running || props.record.duration <= 0) return
      startedAt = Date.now()
      timer = setTimeout(() => dismiss(props.record.key), Math.max(0, remaining))
    })
    onMounted(() => {
      emit("height", el.value!.offsetHeight)
      // Two frames, so the browser paints the starting position first.
      requestAnimationFrame(() => requestAnimationFrame(() => (entered.value = true)))
    })
    onBeforeUnmount(pause)

    let startX = 0
    const release = () => {
      const dx = swipe.value ?? 0
      swipe.value = undefined
      if (Math.abs(dx) <= SWIPE_THRESHOLD) return
      thrown.value = Math.sign(dx) * 400
      dismiss(props.record.key)
    }
    const transform = () => {
      const { y, scale } = props.layout
      if (swipe.value !== undefined) return `translateX(${swipe.value}px)`
      if (thrown.value !== undefined) return `translateX(${thrown.value}px)`
      if (!open.value) return `translateY(${(props.fromTop ? -1 : 1) * ((el.value?.offsetHeight ?? 80) + 24)}px) scale(${scale})`
      return `translateY(${y}px) scale(${scale})`
    }
    return () => {
      const { record, layout } = props
      return {
        class: classes(r.root, { appearance: record.appearance }),
        attrs: {
          ref: el,
          "data-state": open.value ? "open" : "closed",
          "data-front": layout.front ? "" : undefined,
          inert: layout.hidden,
          style: {
            position: "absolute", insetInline: 0, [props.fromTop ? "top" : "bottom"]: 0,
            transformOrigin: `${props.fromTop ? "top" : "bottom"} center`,
            transform: transform(), zIndex: layout.zIndex,
            opacity: layout.hidden ? 0 : undefined, pointerEvents: layout.hidden ? "none" : undefined,
            transitionProperty: swipe.value !== undefined ? "none" : undefined, touchAction: "pan-y",
          },
          onPointerdown: (event: PointerEvent) => {
            if ((event.target as Element).closest("button")) return
            startX = event.clientX
            swipe.value = 0
            el.value!.setPointerCapture(event.pointerId)
          },
          onPointermove: (event: PointerEvent) => { if (swipe.value !== undefined) swipe.value = event.clientX - startX },
          onPointerup: release,
          onPointercancel: () => { swipe.value = undefined },
        },
        children: [h("div", { class: "flex items-start justify-between gap-3" }, [
          h("div", { class: "grid gap-1" }, [
            h("div", { class: "text-sm font-semibold" }, record.title),
            record.description && h("div", { class: "text-sm opacity-90" }, record.description),
          ]),
          h("button", { type: "button", "aria-label": "Dismiss", class: r.close.base, onClick: () => dismiss(record.key) }, "×"),
        ])],
      }
    }
  },
})

/** Render once near the root of the app, then call toast(). */
export const Toaster = part("Toaster", "div", {
  props: {
    id: { type: String, default: DEFAULT_TOASTER },
    placement: { type: String as PropType<keyof typeof r.toaster_placement.variants.value>, default: "top_right" },
    visibleCount: { type: Number, default: 3 },
    gap: { type: Number, default: 14 },
  },
  defaults: { role: "region", "aria-label": "Notifications", "aria-live": "polite", "aria-atomic": "false" },
  setup(props) {
    const heights = reactive(new Map<number, number>())
    const hovered = ref(false)
    const focused = ref(false)
    const expanded = computed(() => hovered.value || focused.value)
    const mine = computed(() => toasts.value.filter((t) => t.toaster === props.id))
    watch(mine, (records) => {
      for (const key of heights.keys()) if (!records.some((t) => t.key === key)) heights.delete(key)
      // Removing the toast under the pointer or focus fires no leave event.
      if (records.length === 0) hovered.value = focused.value = false
    })
    const leaves = (event: MouseEvent | FocusEvent) => !(event.currentTarget as Element).contains(event.relatedTarget as Node | null)
    return () => {
      const front = [...mine.value].reverse()
      const layout = computeStack(front.map((t) => heights.get(t.key) ?? 80), { ...props, expanded: expanded.value })
      return {
        class: [r.toaster.base, r.toaster_placement.variants.value[props.placement]],
        attrs: {
          id: props.id,
          onPointerover: () => (hovered.value = true),
          onPointerout: (event: PointerEvent) => { if (leaves(event)) hovered.value = false },
          onFocusin: () => (focused.value = true),
          onFocusout: (event: FocusEvent) => { if (leaves(event)) focused.value = false },
        },
        children: [h("ol", { class: "m-0 list-none p-0" }, front.map((record, i) =>
          h(ToastItem, {
            key: record.key, record, layout: layout[i]!, held: expanded.value, fromTop: props.placement.startsWith("top"),
            onHeight: (height: number) => heights.set(record.key, height),
          })).reverse())],
      }
    }
  },
})
