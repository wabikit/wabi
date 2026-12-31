import { ChangeDetectionStrategy, Component, computed, input, numberAttribute } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.progress

@Component({
  selector: "[wabiProgress]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: "progressbar", "aria-label": "Progress", "aria-valuemin": "0",
    "[attr.aria-valuemax]": "max()", "[attr.aria-valuenow]": "value()",
  },
  template: `<div [class]="bar" [style.transform]="transform()"></div>`,
})
export class WabiProgress extends Part {
  readonly value = input(0, { transform: numberAttribute })
  readonly max = input(100, { transform: numberAttribute })
  protected readonly bar = r.bar.base
  protected readonly transform = computed(() => `translateX(-${100 - Math.min(100, Math.max(0, (this.value() / this.max()) * 100))}%)`)
  protected override recipe() { return r.root }
}
