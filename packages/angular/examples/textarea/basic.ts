import { Component, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { WabiLabel, WabiTextarea } from "@wabikit/angular"

@Component({
  selector: "textarea-example",
  imports: [FormsModule, WabiLabel, WabiTextarea],
  template: `
    <div class="grid w-full max-w-sm gap-2">
      <label wabiLabel for="bio">Bio</label>
      <textarea wabiTextarea id="bio" [(ngModel)]="bio" placeholder="A few words about you"></textarea>
    </div>
  `,
})
export default class TextareaExample {
  readonly bio = signal("")
}
