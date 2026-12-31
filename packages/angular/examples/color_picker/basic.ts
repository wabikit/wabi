import { Component, signal } from "@angular/core"
import {
  WabiColorPicker, WabiColorPickerArea, WabiColorPickerChannelInput,
  WabiColorPickerChannelSlider, WabiColorPickerContent, WabiColorPickerControl,
  WabiColorPickerLabel, WabiColorPickerSwatch, WabiColorPickerSwatchGroup,
  WabiColorPickerTrigger, WabiColorPickerValueSwatch, WabiColorPickerValueText,
} from "@wabikit/angular"

@Component({
  selector: "color-picker-example",
  imports: [
    WabiColorPicker, WabiColorPickerArea, WabiColorPickerChannelInput,
    WabiColorPickerChannelSlider, WabiColorPickerContent, WabiColorPickerControl,
    WabiColorPickerLabel, WabiColorPickerSwatch, WabiColorPickerSwatchGroup,
    WabiColorPickerTrigger, WabiColorPickerValueSwatch, WabiColorPickerValueText,
  ],
  template: `
    <div wabiColorPicker [(value)]="color" name="color">
      <label wabiColorPickerLabel>Accent color</label>
      <div wabiColorPickerControl>
        <button wabiColorPickerTrigger>
          <span wabiColorPickerValueSwatch></span>
          <span wabiColorPickerValueText></span>
        </button>
      </div>
      <div wabiColorPickerContent>
        <div wabiColorPickerArea></div>
        <div wabiColorPickerChannelSlider channel="hue"></div>
        <input wabiColorPickerChannelInput channel="hex" aria-label="Hex" />
        <div wabiColorPickerSwatchGroup>
          @for (value of swatches; track value) {
            <button wabiColorPickerSwatch [value]="value"></button>
          }
        </div>
      </div>
    </div>
  `,
})
export default class ColorPickerExample {
  readonly swatches = ["#0ea5e9", "#f97316", "#22c55e"]
  readonly color = signal("#0ea5e9")
}
