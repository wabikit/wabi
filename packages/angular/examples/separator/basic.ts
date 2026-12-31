import { Component } from "@angular/core"
import { WabiSeparator } from "@wabikit/angular"

@Component({
  selector: "separator-example",
  imports: [WabiSeparator],
  template: `
    <div class="max-w-sm text-sm">
      <p>Profile</p>
      <div wabiSeparator class="my-4"></div>
      <div class="flex h-5 items-center gap-4">
        <span>Posts</span>
        <div wabiSeparator orientation="vertical"></div>
        <span>Drafts</span>
        <div wabiSeparator orientation="vertical"></div>
        <span>Archive</span>
      </div>
    </div>
  `,
})
export default class SeparatorExample {}
