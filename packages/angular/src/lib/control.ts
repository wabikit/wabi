import { booleanAttribute, computed, Directive, forwardRef, input, signal, type ModelSignal, type Provider, type Type } from "@angular/core"
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from "@angular/forms"
import { Part } from "./part"

/** Makes a control work with ngModel and reactive forms. */
export const accessor = (type: () => Type<unknown>): Provider => ({ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(type), multi: true })

@Directive({ host: { "(focusout)": "touched()" } })
export abstract class Control<T> extends Part implements ControlValueAccessor {
  readonly name = input<string>()
  readonly disabled = input(false, { transform: booleanAttribute })

  /** What a form's null means. */
  protected abstract readonly empty: T
  protected abstract model(): ModelSignal<T>

  private readonly formDisabled = signal(false)
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled())
  protected touched: () => void = () => {}
  private changed: (value: T) => void = () => {}

  protected change(value: T) {
    this.model().set(value)
    this.changed(value)
  }

  writeValue(value: T | null) { this.model().set(value ?? this.empty) }
  registerOnChange(fn: (value: T) => void) { this.changed = fn }
  registerOnTouched(fn: () => void) { this.touched = fn }
  setDisabledState(disabled: boolean) { this.formDisabled.set(disabled) }
}
