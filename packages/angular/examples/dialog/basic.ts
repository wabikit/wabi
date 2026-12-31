import { Component } from "@angular/core"
import {
  WabiButton, WabiDialog, WabiDialogAction, WabiDialogCancel, WabiDialogContent,
  WabiDialogDescription, WabiDialogFooter, WabiDialogHeader, WabiDialogTitle, WabiDialogTrigger,
  WabiInput,
} from "@wabikit/angular"

@Component({
  selector: "dialog-example",
  imports: [
    WabiButton, WabiDialog, WabiDialogAction, WabiDialogCancel, WabiDialogContent,
    WabiDialogDescription, WabiDialogFooter, WabiDialogHeader, WabiDialogTitle,
    WabiDialogTrigger, WabiInput,
  ],
  template: `
    <div wabiDialog #dialog="wabiDialog">
      <button wabiDialogTrigger wabiButton>Edit profile</button>
      <div wabiDialogContent>
        <div wabiDialogHeader>
          <h2 wabiDialogTitle>Edit profile</h2>
          <p wabiDialogDescription>Other people see this name.</p>
        </div>
        <input wabiInput aria-label="Name" value="Ada Lovelace" />
        <div wabiDialogFooter>
          <button wabiDialogCancel>Cancel</button>
          <button wabiDialogAction (click)="dialog.close()">Save</button>
        </div>
      </div>
    </div>
  `,
})
export default class DialogExample {}
