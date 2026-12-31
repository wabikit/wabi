import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, effect, inject, Injectable, input, numberAttribute, output, signal,
} from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"
import { classes } from "../lib/recipe"
import { computeStack } from "../lib/toast-stack"

const r = recipes.toast
const SWIPE_THRESHOLD = 80
const EXIT_MS = 350
const DEFAULT_TOASTER = "wabi-toaster"

export interface ToastOptions {
  title: string
  description?: string
  appearance?: keyof typeof r.root.variants.appearance
  /** Milliseconds; 0 keeps it until dismissed. */
  duration?: number
  /** `id` of the wabiToaster to use, when there are several. */
  toaster?: string
}
interface ToastRecord extends ToastOptions { duration: number; toaster: string; key: number; closing: boolean }
type Layout = ReturnType<typeof computeStack>[number]

/** Shows notifications: inject(WabiToast).show({ title: "Saved" }). */
@Injectable({ providedIn: "root" })
export class WabiToast {
  /** @internal */
  readonly records = signal<ToastRecord[]>([])
  private nextKey = 0

  /** Returns a function that dismisses it. */
  show(options: ToastOptions | string): () => void {
    const given = typeof options === "string" ? { title: options } : options
    const key = this.nextKey++
    this.records.update((records) => [...records, { duration: 5000, toaster: DEFAULT_TOASTER, ...given, key, closing: false }])
    return () => this.dismiss(key)
  }
  /** @internal */
  dismiss(key: number) {
    const record = this.records().find((t) => t.key === key)
    if (!record || record.closing) return
    this.records.update((records) => records.map((t) => (t.key === key ? { ...t, closing: true } : t)))
    setTimeout(() => this.records.update((records) => records.filter((t) => t.key !== key)), EXIT_MS)
  }
}

@Component({
  selector: "[wabiToastItem]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-start justify-between gap-3">
      <div class="grid gap-1">
        <div class="text-sm font-semibold">{{ record().title }}</div>
        @if (record().description) { <div class="text-sm opacity-90">{{ record().description }}</div> }
      </div>
      <button type="button" aria-label="Dismiss" [class]="close" (click)="dismiss()">×</button>
    </div>
  `,
})
export class ToastItem extends Part {
  readonly record = input.required<ToastRecord>()
  readonly layout = input.required<Layout>()
  readonly held = input.required<boolean>()
  readonly fromTop = input.required<boolean>()
  readonly height = output<number>()

  private readonly toasts = inject(WabiToast)
  protected readonly close = r.close.base
  private readonly entered = signal(false)
  private readonly swipe = signal<number | undefined>(undefined)
  private readonly thrown = signal<number | undefined>(undefined)
  private readonly open = computed(() => this.entered() && !this.record().closing)
  private readonly running = computed(() => this.open() && !this.held() && !this.layout().hidden)
  private startX = 0

  constructor() {
    super()
    let elapsed = 0
    effect((onCleanup) => {
      const { duration } = this.record()
      if (!this.running() || duration <= 0) return
      const startedAt = Date.now()
      const timer = setTimeout(() => this.dismiss(), Math.max(0, duration - elapsed))
      onCleanup(() => {
        clearTimeout(timer)
        elapsed += Date.now() - startedAt
      })
    })
    afterNextRender({
      read: () => {
        this.height.emit(this.element.offsetHeight)
        // Two frames, so the browser paints the starting position first.
        requestAnimationFrame(() => requestAnimationFrame(() => this.entered.set(true)))
      },
    })
  }
  protected dismiss() { this.toasts.dismiss(this.record().key) }

  private release() {
    const dx = this.swipe() ?? 0
    this.swipe.set(undefined)
    if (Math.abs(dx) <= SWIPE_THRESHOLD) return
    this.thrown.set(Math.sign(dx) * 400)
    this.dismiss()
  }
  private transform() {
    const { y, scale } = this.layout()
    const x = this.swipe() ?? this.thrown()
    if (x !== undefined) return `translateX(${x}px)`
    if (!this.open()) return `translateY(${(this.fromTop() ? -1 : 1) * ((this.element.offsetHeight || 80) + 24)}px) scale(${scale})`
    return `translateY(${y}px) scale(${scale})`
  }
  protected override recipeClass() { return classes(r.root, { appearance: this.record().appearance }) }
  protected override attrs() {
    const { front, hidden, zIndex } = this.layout()
    const edge = this.fromTop() ? "top" : "bottom"
    return {
      "data-state": this.open() ? "open" : "closed",
      "data-front": front ? "" : undefined,
      inert: hidden,
      style: {
        position: "absolute", insetInline: "0", [edge]: "0", transformOrigin: `${edge} center`, transform: this.transform(), zIndex,
        opacity: hidden ? "0" : undefined, pointerEvents: hidden ? "none" : undefined,
        transitionProperty: this.swipe() !== undefined ? "none" : undefined, touchAction: "pan-y",
      },
      onPointerDown: (event: PointerEvent) => {
        if ((event.target as Element).closest("button")) return
        this.startX = event.clientX
        this.swipe.set(0)
        this.element.setPointerCapture(event.pointerId)
      },
      onPointerMove: (event: PointerEvent) => { if (this.swipe() !== undefined) this.swipe.set(event.clientX - this.startX) },
      onPointerUp: () => this.release(),
      onPointerCancel: () => this.swipe.set(undefined),
    }
  }
}

/** Render once near the root of the app, then call WabiToast.show(). */
@Component({
  selector: "[wabiToaster]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ToastItem],
  host: {
    role: "region", "aria-label": "Notifications", "aria-live": "polite", "aria-atomic": "false", "[attr.id]": "id()",
    "(pointerover)": "hovered.set(true)", "(pointerout)": "leaves($event) && hovered.set(false)",
    "(focusin)": "focused.set(true)", "(focusout)": "leaves($event) && focused.set(false)",
  },
  template: `
    <ol class="m-0 list-none p-0">
      @for (item of items(); track item.record.key) {
        <li wabiToastItem [record]="item.record" [layout]="item.layout" [held]="expanded()" [fromTop]="fromTop()" (height)="measure(item.record.key, $event)"></li>
      }
    </ol>
  `,
})
export class WabiToaster extends Part {
  readonly id = input(DEFAULT_TOASTER)
  readonly placement = input<keyof typeof r.toaster_placement.variants.value>("top_right")
  readonly visibleCount = input(3, { transform: numberAttribute })
  readonly gap = input(14, { transform: numberAttribute })

  private readonly toasts = inject(WabiToast)
  private readonly heights = signal<ReadonlyMap<number, number>>(new Map())
  protected readonly hovered = signal(false)
  protected readonly focused = signal(false)
  protected readonly expanded = computed(() => this.hovered() || this.focused())
  protected readonly fromTop = computed(() => this.placement().startsWith("top"))
  private readonly records = computed(() => this.toasts.records().filter((t) => t.toaster === this.id()))
  protected readonly items = computed(() => {
    const front = [...this.records()].reverse()
    const layout = computeStack(front.map((t) => this.heights().get(t.key) ?? 80), {
      expanded: this.expanded(), visibleCount: this.visibleCount(), gap: this.gap(), placement: this.placement(),
    })
    return front.map((record, i) => ({ record, layout: layout[i]! })).reverse()
  })

  constructor() {
    super()
    // Removing the toast under the pointer or focus fires no leave event.
    effect(() => {
      if (this.records().length > 0) return
      this.hovered.set(false)
      this.focused.set(false)
      this.heights.set(new Map())
    })
  }
  protected measure(key: number, height: number) { this.heights.update((heights) => new Map(heights).set(key, height)) }
  protected leaves(event: MouseEvent | FocusEvent) { return !this.element.contains(event.relatedTarget as Node | null) }
  protected override recipeClass() { return `${r.toaster.base} ${r.toaster_placement.variants.value[this.placement()]}` }
}
