import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core"
import {
  WabiButton, WabiCalendar, WabiColorPicker, WabiColorPickerArea, WabiColorPickerChannelInput, WabiColorPickerChannelSlider, WabiColorPickerContent,
  WabiColorPickerControl, WabiColorPickerLabel, WabiColorPickerSwatch, WabiColorPickerSwatchGroup, WabiColorPickerTrigger, WabiColorPickerValueSwatch,
  WabiColorPickerValueText, WabiCombobox, WabiComboboxContent, WabiComboboxControl, WabiComboboxInput, WabiComboboxLabel, WabiComboboxTrigger,
  WabiDatePicker, WabiFileUpload, WabiFileUploadDropzone, WabiFileUploadList, WabiFileUploadTrigger,
} from "@wabikit/angular"

@Component({
  selector: "[pagePickers]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WabiButton, WabiCalendar, WabiColorPicker, WabiColorPickerArea, WabiColorPickerChannelInput, WabiColorPickerChannelSlider, WabiColorPickerContent,
    WabiColorPickerControl, WabiColorPickerLabel, WabiColorPickerSwatch, WabiColorPickerSwatchGroup, WabiColorPickerTrigger,
    WabiColorPickerValueSwatch, WabiColorPickerValueText, WabiCombobox, WabiComboboxContent, WabiComboboxControl, WabiComboboxInput,
    WabiComboboxLabel, WabiComboboxTrigger, WabiDatePicker, WabiFileUpload, WabiFileUploadDropzone, WabiFileUploadList, WabiFileUploadTrigger,
  ],
  host: { class: "contents" },
  templateUrl: "./pickers.html",
})
export class Pickers {
  readonly countries = [
    { value: "co", label: "Colombia" }, { value: "cr", label: "Costa Rica" }, { value: "mx", label: "Mexico" }, { value: "pe", label: "Peru", disabled: true },
  ]
  readonly country = signal("")
  readonly day = signal("2026-03-10")
  readonly trip = signal(["2026-03-10", "2026-03-12"])
  readonly color = signal("#ff0000")
  readonly files = signal<File[]>([])
  readonly submitted = signal("")
  readonly model = computed(() => JSON.stringify({
    country: this.country(), day: this.day(), trip: this.trip(), color: this.color(), files: this.files().map((f) => f.name),
  }))
  submit(event: Event) {
    event.preventDefault()
    const entries = [...new FormData(event.target as HTMLFormElement)]
    this.submitted.set(JSON.stringify(entries.map(([key, value]) => [key, value instanceof File ? value.name : value])))
  }
}
