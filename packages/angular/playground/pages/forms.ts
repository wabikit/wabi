import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core"
import {
  WabiButton, WabiCheckbox, WabiForm, WabiFormDescription, WabiFormField, WabiFormLabel, WabiFormMessage, WabiInput, WabiInputOTP, WabiLabel,
  WabiNumberInput, WabiRadioGroup, WabiRadioGroupItem, WabiRatingGroup, WabiRatingGroupControl, WabiRatingGroupLabel, WabiSlider, WabiSliderControl,
  WabiSliderLabel, WabiSliderRange, WabiSliderThumb, WabiSliderTrack, WabiSwitch, WabiTagsInput, WabiTagsInputControl, WabiTagsInputInput,
  WabiTagsInputLabel, WabiTextarea, WabiToggle, WabiToggleGroup, WabiToggleGroupItem,
} from "@wabikit/angular"

@Component({
  selector: "[pageForms]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WabiButton, WabiCheckbox, WabiForm, WabiFormDescription, WabiFormField, WabiFormLabel, WabiFormMessage, WabiInput, WabiInputOTP, WabiLabel,
    WabiNumberInput, WabiRadioGroup, WabiRadioGroupItem, WabiRatingGroup, WabiRatingGroupControl, WabiRatingGroupLabel, WabiSlider, WabiSliderControl,
    WabiSliderLabel, WabiSliderRange, WabiSliderThumb, WabiSliderTrack, WabiSwitch, WabiTagsInput, WabiTagsInputControl, WabiTagsInputInput,
    WabiTagsInputLabel, WabiTextarea, WabiToggle, WabiToggleGroup, WabiToggleGroupItem,
  ],
  host: { class: "contents" },
  templateUrl: "./forms.html",
})
export class Forms {
  readonly email = signal("")
  readonly terms = signal(false)
  readonly wifi = signal(false)
  readonly plan = signal<"free" | "pro">("free")
  readonly volume = signal(30)
  readonly range = signal([20, 60])
  readonly bold = signal(false)
  readonly align = signal(["left"])
  readonly amount = signal<number | null>(1.5)
  readonly locale = signal("es-CO")
  readonly weight = signal<number | null>(12.5)
  readonly discount = signal<number | null>(0.5)
  readonly code = signal("")
  readonly stars = signal(2)
  readonly tags = signal(["vue"])
  readonly submitted = signal("")
  readonly model = computed(() => JSON.stringify({
    email: this.email(), terms: this.terms(), wifi: this.wifi(), plan: this.plan(), volume: this.volume(), range: this.range(), bold: this.bold(),
    align: this.align(), amount: this.amount(), code: this.code(), stars: this.stars(), tags: this.tags(),
  }))
  submit(event: Event) {
    event.preventDefault()
    const entries = [...new FormData(event.target as HTMLFormElement)]
    this.submitted.set(JSON.stringify(entries.map(([key, value]) => [key, value instanceof File ? value.name : value])))
  }
}
