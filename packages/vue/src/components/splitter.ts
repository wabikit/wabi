import * as splitter from "@zag-js/splitter"
import type { PropTypes } from "@zag-js/vue"
import { onBeforeUnmount, onMounted, ref, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.splitter
const context = createContext<{ api: ComputedRef<splitter.Api<PropTypes>> }>("Splitter")

/** Fills its parent: set the size there. */
export const Splitter = part("Splitter", "div", {
  props: {
    id: String,
    panels: { type: Array as PropType<splitter.PanelData[]>, required: true as const },
    orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    /** Percentages, use with v-model:size. */
    size: Array as PropType<number[]>,
    defaultSize: Array as PropType<number[]>,
  },
  emits: { "update:size": (_size: number[]) => true },
  setup(props, { emit }) {
    const { api, service } = useZag(splitter.machine, splitter.connect, () => ({
      id: props.id, panels: props.panels, orientation: props.orientation, size: props.size, defaultSize: props.defaultSize,
      onResize: ({ size }) => emit("update:size", size),
    }))
    context.provide({ api })
    // Zag cannot size panels while hidden (inside a closed tab, say); measure once visible.
    const el = ref<HTMLElement>()
    let observer: IntersectionObserver | undefined
    onMounted(() => {
      observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        service.send({ type: "ROOT.RESIZE" })
        if (service.context.get("size").length > 0) observer?.disconnect()
      })
      observer.observe(el.value!)
    })
    onBeforeUnmount(() => observer?.disconnect())
    return () => ({ attrs: { ...api.value.getRootProps(), ref: el } })
  },
})
export const SplitterPanel = part("SplitterPanel", "div", {
  recipe: r.panel,
  props: { id: { type: String, required: true as const } },
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getPanelProps(props) })
  },
})
/** `id` joins the panels at each side: "left:right". */
export const SplitterResizeTrigger = part("SplitterResizeTrigger", "div", {
  recipe: r.resize_trigger,
  props: { id: { type: String as unknown as PropType<`${string}:${string}`>, required: true as const } },
  setup(props, { attrs }) {
    const { api } = context.use()
    return () => ({ attrs: { ...api.value.getResizeTriggerProps(props), "aria-label": attrs["aria-label"] ?? "Resize panels" } })
  },
})
