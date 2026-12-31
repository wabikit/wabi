import { Component, signal } from "@angular/core"
import { WabiRadioGroup, WabiRadioGroupItem } from "@wabikit/angular"

@Component({
  selector: "radio-group-example",
  imports: [WabiRadioGroup, WabiRadioGroupItem],
  template: `
    <div wabiRadioGroup [(value)]="plan" name="plan" aria-label="Plan">
      <label wabiRadioGroupItem value="free">Free</label>
      <label wabiRadioGroupItem value="pro">Pro</label>
      <label wabiRadioGroupItem value="team" disabled>Team</label>
    </div>
  `,
})
export default class RadioGroupExample {
  readonly plan = signal<"free" | "pro" | "team">("free")
}
