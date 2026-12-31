import * as slider from "@zag-js/slider"
import { ChangeDetectionStrategy, Component, computed, Directive, input, model, numberAttribute } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.slider
const changeDetection = ChangeDetectionStrategy.OnPush

/** Use [(value)] or a form with a number, or [min, max] for a range (submitted as name[min] and name[max]). */
@Component({
  selector: "[wabiSlider]",
  changeDetection,
  providers: [accessor(() => WabiSlider)],
  template: `
    <ng-content />
    @if (name(); as name) {
      @for (value of api().value; track $index) {
        <input type="hidden" [name]="isRange() ? name + ($index ? '[max]' : '[min]') : name" [value]="value" [disabled]="isDisabled()" />
      }
    }
  `,
})
export class WabiSlider<T extends number | number[] = number> extends Control<T> {
  readonly id = input<string>()
  readonly value = model<T>(0 as T)
  readonly min = input(0, { transform: numberAttribute })
  readonly max = input(100, { transform: numberAttribute })
  readonly step = input(1, { transform: numberAttribute })
  readonly orientation = input<"horizontal" | "vertical">("horizontal")
  protected readonly isRange = computed(() => Array.isArray(this.value()))
  protected get empty() { return (this.isRange() ? [this.min(), this.max()] : this.min()) as T }
  /** @internal */
  readonly api = injectZag(slider.machine, slider.connect, () => ({
    id: this.id(), value: ([] as number[]).concat(this.value()),
    min: this.min(), max: this.max(), step: this.step(), orientation: this.orientation(), disabled: this.isDisabled(),
    thumbAlignment: "center" as const,
    onValueChange: ({ value }) => this.change((this.isRange() ? value : value[0]) as T),
  })).api
  protected override model() { return this.value }
  protected override recipeClass() {
    return this.orientation() === "vertical" ? "relative flex flex-col items-center h-48 w-5" : "relative flex flex-col w-full"
  }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiSliderLabel]" })
export class WabiSliderLabel extends Part {
  private readonly root = injectRoot(WabiSlider, "wabiSlider")
  protected override recipe() { return r.label }
  protected override attrs() { return this.root.api().getLabelProps() }
}
@Component({
  selector: "[wabiSliderControl]",
  changeDetection,
  imports: [Spread],
  template: `
    <ng-content />
    @if (points().length) {
      <div [class]="vertical() ? 'absolute left-full inset-y-0 ml-2 pointer-events-none' : 'absolute top-full left-0 w-full mt-1 pointer-events-none'">
        <div [wabiSpread]="root.api().getMarkerGroupProps()" class="relative w-full h-full">
          @for (mark of points(); track mark.value) {
            <div [wabiSpread]="root.api().getMarkerProps(mark)" [class]="vertical() ? 'absolute flex items-center' : 'absolute flex items-center flex-col'">
              <span [class]="vertical() ? 'block rounded-full bg-muted-foreground h-0.5 w-2' : 'block rounded-full bg-muted-foreground h-2 w-0.5'"></span>
              @if (mark.label) {
                <span [class]="vertical() ? 'block text-xs text-muted-foreground whitespace-nowrap ml-2' : 'block text-xs text-muted-foreground whitespace-nowrap mt-1'">{{ mark.label }}</span>
              }
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class WabiSliderControl extends Part {
  readonly marks = input<(number | { value: number; label?: string })[]>([])
  protected readonly root = injectRoot(WabiSlider, "wabiSlider")
  protected readonly vertical = computed(() => this.root.orientation() === "vertical")
  protected readonly points = computed(() => this.marks().map((mark): { value: number; label?: string } => (typeof mark === "number" ? { value: mark } : mark)))
  protected override recipeClass() {
    const vertical = this.vertical()
    return `relative flex w-full items-center${vertical ? " h-full flex-col" : ""}${this.points().length ? (vertical ? " mr-12" : " mb-8") : ""}`
  }
  protected override attrs() { return this.root.api().getControlProps() }
}
@Directive({ selector: "[wabiSliderTrack]" })
export class WabiSliderTrack extends Part {
  private readonly root = injectRoot(WabiSlider, "wabiSlider")
  protected override recipe() { return r.track }
  protected override attrs() { return this.root.api().getTrackProps() }
}
@Directive({ selector: "[wabiSliderRange]" })
export class WabiSliderRange extends Part {
  private readonly root = injectRoot(WabiSlider, "wabiSlider")
  protected override recipe() { return r.range }
  protected override attrs() { return this.root.api().getRangeProps() }
}
/** Without a wabiSliderLabel, pass an aria-label. */
@Directive({ selector: "[wabiSliderThumb]" })
export class WabiSliderThumb extends Part {
  readonly index = input(0, { transform: numberAttribute })
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  private readonly root = injectRoot(WabiSlider, "wabiSlider")
  protected override recipe() { return r.thumb }
  protected override attrs() {
    return { ...this.root.api().getThumbProps({ index: this.index() }), ...(this.ariaLabel() && { "aria-label": this.ariaLabel(), "aria-labelledby": null }) }
  }
}
