import { Component, signal } from "@angular/core"
import {
  WabiCombobox, WabiComboboxContent, WabiComboboxControl, WabiComboboxInput, WabiComboboxLabel,
  WabiComboboxTrigger,
} from "@wabikit/angular"

@Component({
  selector: "combobox-example",
  imports: [
    WabiCombobox, WabiComboboxContent, WabiComboboxControl, WabiComboboxInput,
    WabiComboboxLabel, WabiComboboxTrigger,
  ],
  template: `
    <div wabiCombobox [(value)]="country" [items]="countries" name="country" class="w-72">
      <label wabiComboboxLabel>Country</label>
      <div wabiComboboxControl>
        <input wabiComboboxInput />
        <button wabiComboboxTrigger></button>
      </div>
      <ul wabiComboboxContent></ul>
    </div>
  `,
})
export default class ComboboxExample {
  readonly countries = [
    { value: "co", label: "Colombia" },
    { value: "cr", label: "Costa Rica" },
    { value: "mx", label: "Mexico" },
    { value: "pe", label: "Peru" },
  ]
  readonly country = signal("")
}
