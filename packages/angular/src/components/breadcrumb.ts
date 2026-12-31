import { ChangeDetectionStrategy, Component, Directive } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { Part } from "../lib/part"

const r = recipes.breadcrumb

@Directive({ selector: "[wabiBreadcrumb]", host: { "aria-label": "breadcrumb" } })
export class WabiBreadcrumb extends Part {}
@Directive({ selector: "[wabiBreadcrumbList]" })
export class WabiBreadcrumbList extends Part {
  protected override recipe() { return r.list }
}
@Directive({ selector: "[wabiBreadcrumbItem]" })
export class WabiBreadcrumbItem extends Part {
  protected override recipe() { return r.item }
}
@Directive({ selector: "[wabiBreadcrumbLink]" })
export class WabiBreadcrumbLink extends Part {
  protected override recipe() { return r.link }
}
@Directive({ selector: "[wabiBreadcrumbPage]", host: { "aria-current": "page" } })
export class WabiBreadcrumbPage extends Part {
  protected override recipe() { return r.page }
}
@Component({
  selector: "[wabiBreadcrumbSeparator]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon], host: { role: "presentation", "aria-hidden": "true" },
  template: `<ng-content><svg wabiIcon="chevronRight" class="h-4 w-4"></svg></ng-content>`,
})
export class WabiBreadcrumbSeparator extends Part {
  protected override recipe() { return r.separator }
}
@Component({
  selector: "[wabiBreadcrumbEllipsis]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon], host: { role: "presentation" },
  template: `<svg wabiIcon="dots" class="h-4 w-4"></svg><span class="sr-only">More</span>`,
})
export class WabiBreadcrumbEllipsis extends Part {
  protected override recipe() { return r.ellipsis }
}
