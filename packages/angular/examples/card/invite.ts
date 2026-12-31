import { Component, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import {
  WabiButton, WabiCard, WabiCardContent, WabiCardDescription, WabiCardFooter, WabiCardHeader,
  WabiCardTitle, WabiCheckbox, WabiInput, WabiLabel,
} from "@wabikit/angular"

@Component({
  selector: "card-invite-example",
  imports: [
    FormsModule, WabiButton, WabiCard, WabiCardContent, WabiCardDescription, WabiCardFooter,
    WabiCardHeader, WabiCardTitle, WabiCheckbox, WabiInput, WabiLabel,
  ],
  template: `
    <div wabiCard>
      <div wabiCardHeader>
        <h2 wabiCardTitle>Invite a teammate</h2>
        <p wabiCardDescription>They get a link by email.</p>
      </div>
      <div wabiCardContent class="grid gap-3">
        <label wabiLabel for="email">Email</label>
        <input wabiInput id="email" type="email" [(ngModel)]="email" />
        <label wabiCheckbox [(checked)]="canEdit" name="edit">Can edit</label>
      </div>
      <div wabiCardFooter>
        <button wabiButton>Send invite</button>
      </div>
    </div>
  `,
})
export default class CardInviteExample {
  readonly email = signal("")
  readonly canEdit = signal(true)
}
