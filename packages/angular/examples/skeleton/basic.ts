import { Component } from "@angular/core"
import { WabiSkeleton } from "@wabikit/angular"

@Component({
  selector: "skeleton-example",
  imports: [WabiSkeleton],
  template: `
    <div class="flex items-center gap-4">
      <div wabiSkeleton class="size-12 rounded-full"></div>
      <div class="grid gap-2">
        <div wabiSkeleton class="h-4 w-48"></div>
        <div wabiSkeleton class="h-4 w-32"></div>
      </div>
    </div>
  `,
})
export default class SkeletonExample {}
