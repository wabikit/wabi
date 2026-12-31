import { Component, inject } from "@angular/core"
import { WabiButton, WabiToast, WabiToaster } from "@wabikit/angular"

@Component({
  selector: "toast-example",
  imports: [WabiButton, WabiToaster],
  template: `
    <div class="flex flex-wrap gap-3">
      <button wabiButton (click)="toast.show({ title: 'Changes saved' })">Save</button>
      <button
        wabiButton
        appearance="outline"
        (click)="toast.show({ title: 'Invite sent', description: 'Grace has 7 days to accept.', appearance: 'success' })"
      >
        Invite
      </button>
    </div>

    <!-- Once per app, for example in the root component -->
    <div wabiToaster placement="bottom_right"></div>
  `,
})
export default class ToastExample {
  readonly toast = inject(WabiToast)
}
