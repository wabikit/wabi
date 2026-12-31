import * as colorPicker from "@zag-js/color-picker"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, input, linkedSignal, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { cn } from "../lib/cn"
import { accessor, Control } from "../lib/control"
import { Overlay } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag, type Attrs } from "../lib/zag"

const r = recipes.color_picker
const changeDetection = ChangeDetectionStrategy.OnPush

const parse = (value: string) => {
  try {
    return colorPicker.parse(value)
  } catch {
    return colorPicker.parse("#000000")
  }
}

/** Use [(value)] or a form with a CSS color. It is written back in `format`. */
@Component({
  selector: "[wabiColorPicker]", changeDetection,
  providers: [accessor(() => WabiColorPicker)],
  template: `
    <ng-content />
    @if (name()) { <input type="hidden" [name]="name()" [value]="text()" [disabled]="isDisabled()" /> }
  `,
})
export class WabiColorPicker extends Control<string> {
  readonly id = input<string>()
  readonly value = model("#000000")
  readonly format = input<"rgba" | "hsla" | "hsba">("rgba")
  /** Use [(open)]. */
  readonly open = model(false)
  /** Moves the content under <body>. Read once, when the content first renders. */
  readonly portal = input(true, { transform: booleanAttribute })

  protected readonly empty = "#000000"
  // Hue and saturation do not survive a trip through "rgb(0, 0, 0)", and the hue
  // slider needs them, so keep the color in the picker's own space.
  private readonly space = computed((): colorPicker.ColorFormat => (this.format() === "hsla" ? "hsla" : "hsba"))
  private readonly color = linkedSignal<{ value: string; format: "rgba" | "hsla" | "hsba"; space: colorPicker.ColorFormat }, colorPicker.Color>({
    source: () => ({ value: this.value(), format: this.format(), space: this.space() }),
    computation: ({ value, format, space }, previous) =>
      (previous && previous.value.toString(format) === value ? previous.value : parse(value)).toFormat(space),
  })
  /** @internal */
  readonly text = computed(() => this.color().toString(this.format()))
  /** @internal */
  readonly api = injectZag(colorPicker.machine, colorPicker.connect, () => ({
    id: this.id(), value: this.color(), format: this.space(), disabled: this.isDisabled(), open: this.open(),
    onValueChange: ({ value }) => {
      const before = this.text()
      this.color.set(value.toFormat(this.space()))
      if (this.text() !== before) this.change(this.text())
    },
    onOpenChange: ({ open }) => this.open.set(open),
  })).api
  protected override model() { return this.value }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}

@Directive()
abstract class ColorPart extends Part {
  protected readonly root = injectRoot(WabiColorPicker, "wabiColorPicker")
}
@Directive({ selector: "[wabiColorPickerLabel]" })
export class WabiColorPickerLabel extends ColorPart {
  protected override recipe() { return r.label }
  protected override attrs() { return this.root.api().getLabelProps() }
}
@Directive({ selector: "[wabiColorPickerControl]" })
export class WabiColorPickerControl extends ColorPart {
  protected override recipe() { return r.control }
  protected override attrs() { return this.root.api().getControlProps() }
}
@Directive({ selector: "[wabiColorPickerTrigger]" })
export class WabiColorPickerTrigger extends ColorPart {
  protected override recipe() { return r.trigger }
  protected override attrs() {
    const trigger = this.root.api().getTriggerProps() as Attrs
    // Name it after the label and the current color, not the label alone.
    return { ...trigger, "aria-label": `select color. current color is ${this.root.text()}`, "aria-labelledby": `${trigger["aria-labelledby"]} ${trigger["id"]}` }
  }
}
@Directive({ selector: "[wabiColorPickerValueSwatch]", host: { "aria-hidden": "true", "[style.background]": "root.text()" } })
export class WabiColorPickerValueSwatch extends ColorPart {
  protected override recipe() { return r.value_swatch }
}
@Component({ selector: "[wabiColorPickerValueText]", changeDetection, template: `{{ root.text() }}` })
export class WabiColorPickerValueText extends ColorPart {
  protected override recipe() { return r.value_text }
  protected override attrs() { return this.root.api().getValueTextProps() }
}
@Directive({ selector: "[wabiColorPickerContent]" })
export class WabiColorPickerContent extends Overlay {
  private readonly root = injectRoot(WabiColorPicker, "wabiColorPicker")
  protected override positioner = { recipe: r.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return this.root.api().getContentProps() }
  protected override recipe() { return r.content }
}
@Component({
  selector: "[wabiColorPickerArea]", changeDetection, imports: [Spread],
  template: `
    <div [wabiSpread]="root.api().getAreaBackgroundProps()" [class]="background"></div>
    <div [wabiSpread]="root.api().getAreaThumbProps()" [class]="thumb"></div>
  `,
})
export class WabiColorPickerArea extends ColorPart {
  protected readonly background = r.area_background.base
  // Zag already centers it with an inline transform.
  protected readonly thumb = cn(r.area_thumb.base, "translate-none")
  protected override recipe() { return r.area }
  protected override attrs() { return this.root.api().getAreaProps() }
}
@Component({
  selector: "[wabiColorPickerChannelSlider]", changeDetection, imports: [Spread],
  template: `
    <div [wabiSpread]="root.api().getChannelSliderTrackProps(props())" [class]="track"></div>
    <div [wabiSpread]="root.api().getChannelSliderThumbProps(props())" [class]="thumb"></div>
  `,
})
export class WabiColorPickerChannelSlider extends ColorPart {
  readonly channel = input.required<colorPicker.ColorChannel>()
  protected readonly props = computed(() => ({ channel: this.channel() }))
  // Zag sets position: relative inline, which cancels inset-0.
  protected readonly track = cn(r.slider_track.base, "h-full w-full")
  protected readonly thumb = r.slider_thumb.base
  protected override recipe() { return r.channel_slider }
  protected override attrs() { return this.root.api().getChannelSliderProps(this.props()) }
}
@Directive({ selector: "input[wabiColorPickerChannelInput]" })
export class WabiColorPickerChannelInput extends ColorPart {
  readonly channel = input<colorPicker.ExtendedColorChannel>("hex")
  protected override recipe() { return r.channel_input }
  protected override attrs() { return this.root.api().getChannelInputProps({ channel: this.channel() }) }
}
@Directive({ selector: "[wabiColorPickerSwatchGroup]" })
export class WabiColorPickerSwatchGroup extends ColorPart {
  protected override recipe() { return r.swatch_group }
  protected override attrs() { return this.root.api().getSwatchGroupProps() }
}
@Component({
  selector: "[wabiColorPickerSwatch]", changeDetection, imports: [Spread],
  template: `
    <div [wabiSpread]="root.api().getSwatchProps(props())" class="h-full w-full rounded"></div>
    <div [wabiSpread]="root.api().getSwatchIndicatorProps(props())" [class]="indicator">✓</div>
  `,
})
export class WabiColorPickerSwatch extends ColorPart {
  readonly value = input.required<string>()
  protected readonly props = computed(() => ({ value: this.value() }))
  protected readonly indicator = r.swatch_indicator.base
  protected override recipe() { return r.swatch }
  protected override attrs() { return this.root.api().getSwatchTriggerProps(this.props()) }
}
