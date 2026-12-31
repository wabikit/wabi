import { Component, signal } from "@angular/core"
import { WabiButton, WabiProgress } from "@wabikit/angular"

@Component({
  selector: "progress-example",
  imports: [WabiButton, WabiProgress],
  template: `
    <div class="grid max-w-sm gap-4">
      <div wabiProgress [value]="done()" aria-label="Upload"></div>
      <button wabiButton appearance="outline" class="w-fit" (click)="done.set((done() + 10) % 110)">Add 10%</button>
    </div>
  `,
})
export default class ProgressExample {
  readonly done = signal(30)
}
