import { Component, signal } from "@angular/core"
import {
  WabiPagination, WabiPaginationContent, WabiPaginationEllipsis, WabiPaginationItem,
  WabiPaginationLink, WabiPaginationNext, WabiPaginationPrevious,
} from "@wabikit/angular"

@Component({
  selector: "pagination-example",
  imports: [
    WabiPagination, WabiPaginationContent, WabiPaginationEllipsis, WabiPaginationItem,
    WabiPaginationLink, WabiPaginationNext, WabiPaginationPrevious,
  ],
  template: `
    <nav wabiPagination>
      <ul wabiPaginationContent>
        <li wabiPaginationItem><button wabiPaginationPrevious (click)="go(page() - 1)"></button></li>
        @for (number of pages; track number) {
          <li wabiPaginationItem>
            <button wabiPaginationLink [active]="number === page()" (click)="go(number)">{{ number }}</button>
          </li>
        }
        <li wabiPaginationItem><span wabiPaginationEllipsis></span></li>
        <li wabiPaginationItem><button wabiPaginationNext (click)="go(page() + 1)"></button></li>
      </ul>
    </nav>
  `,
})
export default class PaginationExample {
  readonly pages = [1, 2, 3]
  readonly page = signal(2)

  go(page: number) {
    this.page.set(Math.min(3, Math.max(1, page)))
  }
}
