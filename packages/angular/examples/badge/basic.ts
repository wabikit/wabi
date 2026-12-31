import { Component } from "@angular/core"
import { WabiBadge } from "@wabikit/angular"

@Component({
  selector: "badge-example",
  imports: [WabiBadge],
  template: `
    <div class="flex flex-wrap gap-2">
      <span wabiBadge>New</span>
      <span wabiBadge appearance="secondary">Draft</span>
      <span wabiBadge appearance="outline">Archived</span>
      <span wabiBadge appearance="destructive">Overdue</span>
    </div>
  `,
})
export default class BadgeExample {}
