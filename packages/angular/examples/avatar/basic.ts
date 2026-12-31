import { Component } from "@angular/core"
import { WabiAvatar, WabiAvatarFallback, WabiAvatarImage } from "@wabikit/angular"

@Component({
  selector: "avatar-example",
  imports: [WabiAvatar, WabiAvatarFallback, WabiAvatarImage],
  template: `
    <div class="flex gap-3">
      <span wabiAvatar>
        <img wabiAvatarImage src="/avatar-sample.svg" alt="Ada Lovelace" />
        <span wabiAvatarFallback>AL</span>
      </span>
      <span wabiAvatar>
        <span wabiAvatarFallback>GH</span>
      </span>
    </div>
  `,
})
export default class AvatarExample {}
