import { booleanAttribute, ChangeDetectionStrategy, Component, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { Part } from "../lib/part"
import { classes } from "../lib/recipe"

const r = recipes.pagination

@Directive({ selector: "[wabiPagination]", host: { "aria-label": "pagination" } })
export class WabiPagination extends Part {
  protected override recipe() { return r.root }
}
@Directive({ selector: "[wabiPaginationContent]" })
export class WabiPaginationContent extends Part {
  protected override recipe() { return r.content }
}
@Directive({ selector: "[wabiPaginationItem]" })
export class WabiPaginationItem extends Part {}
@Directive({ selector: "[wabiPaginationLink]", host: { "[attr.aria-current]": "active() ? 'page' : null" } })
export class WabiPaginationLink extends Part {
  readonly active = input(false, { transform: booleanAttribute })
  protected override recipeClass() { return classes(r.link, { state: this.active() ? "active" : "inactive" }) }
}
@Component({
  selector: "[wabiPaginationPrevious]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon], host: { "aria-label": "Go to previous page" },
  template: `<svg wabiIcon="chevronLeft" class="h-4 w-4"></svg><span><ng-content>Previous</ng-content></span>`,
})
export class WabiPaginationPrevious extends Part {
  protected override recipeClass() { return `${classes(r.link)} ${r.previous.base}` }
}
@Component({
  selector: "[wabiPaginationNext]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon], host: { "aria-label": "Go to next page" },
  template: `<span><ng-content>Next</ng-content></span><svg wabiIcon="chevronRight" class="h-4 w-4"></svg>`,
})
export class WabiPaginationNext extends Part {
  protected override recipeClass() { return `${classes(r.link)} ${r.next.base}` }
}
@Component({
  selector: "[wabiPaginationEllipsis]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `<svg wabiIcon="dots" class="h-4 w-4"></svg><span class="sr-only">More pages</span>`,
})
export class WabiPaginationEllipsis extends Part {
  protected override recipe() { return r.ellipsis }
}
