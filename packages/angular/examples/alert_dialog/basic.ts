import { Component } from "@angular/core"
import {
  WabiAlertDialog, WabiAlertDialogAction, WabiAlertDialogCancel, WabiAlertDialogContent,
  WabiAlertDialogDescription, WabiAlertDialogFooter, WabiAlertDialogHeader,
  WabiAlertDialogTitle, WabiAlertDialogTrigger, WabiButton,
} from "@wabikit/angular"

@Component({
  selector: "alert-dialog-example",
  imports: [
    WabiAlertDialog, WabiAlertDialogAction, WabiAlertDialogCancel, WabiAlertDialogContent,
    WabiAlertDialogDescription, WabiAlertDialogFooter, WabiAlertDialogHeader,
    WabiAlertDialogTitle, WabiAlertDialogTrigger, WabiButton,
  ],
  template: `
    <div wabiAlertDialog #dialog="wabiAlertDialog">
      <button wabiAlertDialogTrigger wabiButton appearance="destructive">Delete project</button>
      <div wabiAlertDialogContent>
        <div wabiAlertDialogHeader>
          <h2 wabiAlertDialogTitle>Delete this project?</h2>
          <p wabiAlertDialogDescription>Its files are removed for everyone.</p>
        </div>
        <div wabiAlertDialogFooter>
          <button wabiAlertDialogCancel>Keep it</button>
          <button wabiAlertDialogAction appearance="destructive" (click)="dialog.close()">Delete</button>
        </div>
      </div>
    </div>
  `,
})
export default class AlertDialogExample {}
