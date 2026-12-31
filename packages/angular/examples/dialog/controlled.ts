import { Component, signal } from "@angular/core"
import {
  WabiButton, WabiDialog, WabiDialogContent, WabiDialogDescription, WabiDialogFooter,
  WabiDialogTitle,
} from "@wabikit/angular"

@Component({
  selector: "dialog-controlled-example",
  imports: [
    WabiButton, WabiDialog, WabiDialogContent, WabiDialogDescription, WabiDialogFooter,
    WabiDialogTitle,
  ],
  template: `
    <button wabiButton appearance="outline" (click)="open.set(true)">Open from code</button>
    <div wabiDialog [(open)]="open">
      <div wabiDialogContent>
        <h2 wabiDialogTitle>Opened with a signal</h2>
        <p wabiDialogDescription>Set it to false to close the dialog.</p>
        <div wabiDialogFooter>
          <button wabiButton (click)="open.set(false)">Close</button>
        </div>
      </div>
    </div>
  `,
})
export default class DialogControlledExample {
  readonly open = signal(false)
}
