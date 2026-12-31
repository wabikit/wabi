import { Component } from "@angular/core"
import {
  WabiButton, WabiCard, WabiCardContent, WabiCardDescription, WabiCardFooter, WabiCardHeader,
  WabiCardTitle,
} from "@wabikit/angular"

@Component({
  selector: "card-example",
  imports: [
    WabiButton, WabiCard, WabiCardContent, WabiCardDescription, WabiCardFooter, WabiCardHeader,
    WabiCardTitle,
  ],
  template: `
    <div wabiCard class="w-full max-w-sm">
      <div wabiCardHeader>
        <h3 wabiCardTitle>Team plan</h3>
        <p wabiCardDescription>Billed every month.</p>
      </div>
      <div wabiCardContent>Five people can edit at the same time.</div>
      <div wabiCardFooter>
        <button wabiButton>Change plan</button>
      </div>
    </div>
  `,
})
export default class CardExample {}
