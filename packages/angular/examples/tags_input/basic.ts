import { Component, signal } from "@angular/core"
import {
  WabiTagsInput, WabiTagsInputControl, WabiTagsInputInput, WabiTagsInputLabel,
} from "@wabikit/angular"

@Component({
  selector: "tags-input-example",
  imports: [WabiTagsInput, WabiTagsInputControl, WabiTagsInputInput, WabiTagsInputLabel],
  template: `
    <div wabiTagsInput [(value)]="tags" name="tags" [max]="5" class="max-w-md">
      <label wabiTagsInputLabel>Tags</label>
      <div wabiTagsInputControl><input wabiTagsInputInput placeholder="Add a tag" /></div>
    </div>
  `,
})
export default class TagsInputExample {
  readonly tags = signal(["angular", "rails"])
}
