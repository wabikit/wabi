import * as numberInput from "@zag-js/number-input"
import * as pinInput from "@zag-js/pin-input"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, linkedSignal, model, numberAttribute, output } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { classes } from "../lib/recipe"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const n = recipes.number_input.root
const changeDetection = ChangeDetectionStrategy.OnPush
const WIDTHS = { sm: "w-8", md: "w-10", lg: "w-11" }
const optionalNumber = (value: unknown) => (value == null ? undefined : numberAttribute(value))

/** Use [(value)] or a form with a number; null when empty. `id`, aria-label and placeholder go to the field. */
@Component({
  selector: "[wabiNumberInput]",
  changeDetection,
  imports: [Spread],
  providers: [accessor(() => WabiNumberInput)],
  host: { "[attr.aria-label]": "null", "[attr.id]": "null", "[attr.placeholder]": "null" },
  template: `
    <div [wabiSpread]="api().getControlProps()" [class]="control()">
      <button [wabiSpread]="api().getDecrementTriggerProps()" [class]="trigger()">−</button>
      <input [wabiSpread]="inputProps()" [class]="field()" />
      <button [wabiSpread]="api().getIncrementTriggerProps()" [class]="trigger()">+</button>
    </div>
    <!-- The visible field holds formatted text ("$1,200"); submit the number. -->
    @if (name()) { <input type="hidden" [name]="name()" [value]="value() ?? ''" [disabled]="isDisabled()" /> }
  `,
})
export class WabiNumberInput extends Control<number | null> {
  readonly id = input<string>()
  readonly value = model<number | null>(null)
  readonly min = input(undefined, { transform: optionalNumber })
  readonly max = input(undefined, { transform: optionalNumber })
  readonly step = input(1, { transform: numberAttribute })
  readonly precision = input(undefined, { transform: optionalNumber })
  readonly format = input<"decimal" | "currency" | "percent">("decimal")
  readonly currency = input("USD")
  readonly locale = input<string>()
  readonly size = input<keyof typeof n.variants.size>("md")
  readonly allowMouseWheel = input(false, { transform: booleanAttribute })
  readonly invalid = input(false, { transform: booleanAttribute })
  readonly placeholder = input<string>()
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })

  protected readonly empty = null
  // Zag works on the text being typed ("1." on the way to "1.5"), so keep that
  // text and only replace it when the caller sets a different number.
  private typed: number | null = null
  private readonly formatOptions = computed((): Intl.NumberFormatOptions => ({
    style: this.format(),
    ...(this.format() === "currency" && { currency: this.currency() }),
    ...(this.precision() !== undefined && { minimumFractionDigits: this.precision(), maximumFractionDigits: this.precision() }),
  }))
  // Zag reads the text as people of the locale write it: "1.5" is fifteen in German.
  private readonly formatter = computed(() => new Intl.NumberFormat(this.locale() ?? "en-US", { ...this.formatOptions(), maximumFractionDigits: 20 }))
  private readonly text = linkedSignal<{ value: number | null; formatter: Intl.NumberFormat }, string>({
    source: () => ({ value: this.value(), formatter: this.formatter() }),
    computation: ({ value, formatter }, previous) => {
      if (previous && value === this.typed && formatter === previous.source.formatter) return previous.value
      this.typed = value
      return value == null ? "" : formatter.format(value)
    },
  })
  protected readonly api = injectZag(numberInput.machine, numberInput.connect, () => ({
    ids: this.id() ? { input: this.id() } : undefined,
    value: this.text(), min: this.min(), max: this.max(), step: this.step(), formatOptions: this.formatOptions(), locale: this.locale(),
    allowMouseWheel: this.allowMouseWheel(), invalid: this.invalid(), disabled: this.isDisabled(),
    onValueChange: ({ value, valueAsNumber }) => {
      this.text.set(value)
      this.typed = Number.isNaN(valueAsNumber) ? null : valueAsNumber
      if (this.typed !== this.value()) this.change(this.typed)
    },
  })).api

  protected readonly inputProps = computed(() => ({ ...this.api().getInputProps(), "aria-label": this.ariaLabel(), placeholder: this.placeholder() }))
  protected readonly control = computed(() => classes(n, { size: this.size() }))
  protected readonly trigger = computed(() =>
    `${WIDTHS[this.size()]} h-full shrink-0 inline-flex items-center justify-center select-none ` +
    "text-lg leading-none text-muted-foreground transition-colors motion-reduce:transition-none " +
    "hover:bg-accent hover:text-accent-foreground active:bg-accent/80 disabled:pointer-events-none disabled:opacity-50")
  protected readonly field = computed(() =>
    `flex-1 w-full min-w-0 border-x border-input bg-transparent text-center px-2 ${this.size() === "lg" ? "text-base" : "text-sm"} ` +
    "placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed")
  protected override model() { return this.value }
  protected override recipeClass() { return "inline-flex w-fit" }
  protected override attrs() { return this.api().getRootProps() }
}

/** Use [(value)] or a form with the code as a string. */
@Component({
  selector: "[wabiInputOTP]",
  changeDetection,
  imports: [Spread],
  providers: [accessor(() => WabiInputOTP)],
  host: { role: "group", "aria-label": "One-time passcode" },
  template: `
    @for (slot of slots(); track $index) { <input [wabiSpread]="api().getInputProps({ index: $index })" [class]="slotClass" /> }
    @if (name()) { <input type="hidden" [name]="name()" [value]="value()" [disabled]="isDisabled()" /> }
  `,
})
export class WabiInputOTP extends Control<string> {
  readonly id = input<string>()
  readonly value = model("")
  readonly length = input(6, { transform: numberAttribute })
  readonly type = input<"numeric" | "alphanumeric" | "alphabetic">("numeric")
  readonly mask = input(false, { transform: booleanAttribute })
  readonly otp = input(true, { transform: booleanAttribute })
  readonly placeholder = input("○")
  readonly invalid = input(false, { transform: booleanAttribute })
  readonly required = input(false, { transform: booleanAttribute })
  /** Every slot is filled. */
  readonly completed = output<string>()

  protected readonly empty = ""
  protected readonly slotClass = recipes.input_otp.slot.base
  // One entry per slot: joining would lose which slots are empty.
  protected readonly slots = linkedSignal<{ value: string; length: number }, string[]>({
    source: () => ({ value: this.value(), length: this.length() }),
    computation: ({ value, length }, previous) =>
      previous && previous.value.length === length && previous.value.join("") === value ? previous.value : Array.from({ length }, (_, i) => value[i] ?? ""),
  })
  protected readonly api = injectZag(pinInput.machine, pinInput.connect, () => ({
    id: this.id(), count: this.length(), type: this.type(), mask: this.mask(), otp: this.otp(), placeholder: this.placeholder(),
    disabled: this.isDisabled(), invalid: this.invalid(), required: this.required(), value: this.slots(),
    translations: { inputLabel: (index: number, length: number) => `Digit ${index + 1} of ${length}` },
    onValueChange: ({ value }) => {
      this.slots.set(value)
      this.change(value.join(""))
    },
    onValueComplete: ({ valueAsString }) => this.completed.emit(valueAsString),
  })).api
  protected override model() { return this.value }
  protected override recipe() { return recipes.input_otp.root }
  protected override attrs() { return this.api().getRootProps() }
}
