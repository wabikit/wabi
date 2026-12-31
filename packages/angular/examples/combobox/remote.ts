import { Component, signal } from "@angular/core"
import {
  WabiCombobox, WabiComboboxContent, WabiComboboxControl, WabiComboboxInput, WabiComboboxLabel,
  WabiComboboxTrigger, type ComboboxOption,
} from "@wabikit/angular"

const CITIES = ["Bogotá", "Cali", "Cartagena", "Medellín", "Pereira"]

@Component({
  selector: "combobox-remote-example",
  imports: [
    WabiCombobox, WabiComboboxContent, WabiComboboxControl, WabiComboboxInput,
    WabiComboboxLabel, WabiComboboxTrigger,
  ],
  template: `
    <div
      wabiCombobox
      [(value)]="city"
      [items]="found()"
      [filter]="false"
      placeholder="Type a city"
      class="w-72"
      (search)="search($event)"
    >
      <label wabiComboboxLabel>City</label>
      <div wabiComboboxControl>
        <input wabiComboboxInput />
        <button wabiComboboxTrigger></button>
      </div>
      <ul wabiComboboxContent></ul>
    </div>
  `,
})
export default class ComboboxRemoteExample {
  readonly found = signal<ComboboxOption[]>([])
  readonly city = signal("")

  // Replace this with a request to your server.
  async search(text: string) {
    const matches = CITIES.filter((name) => name.toLowerCase().includes(text.toLowerCase()))
    this.found.set(matches.map((name) => ({ value: name, label: name })))
  }
}
