import { ChangeDetectionStrategy, Component, signal } from "@angular/core"
import {
  WabiAlert, WabiAlertDescription, WabiAlertTitle, WabiAvatar, WabiAvatarFallback, WabiBadge, WabiBreadcrumb, WabiBreadcrumbEllipsis,
  WabiBreadcrumbItem, WabiBreadcrumbLink, WabiBreadcrumbList, WabiBreadcrumbPage, WabiBreadcrumbSeparator, WabiButton, WabiCard, WabiCardContent,
  WabiCardDescription, WabiCardFooter, WabiCardHeader, WabiCardTitle, WabiDataTable, WabiDataTableCheckbox, WabiDataTableColumnHeader, WabiPagination,
  WabiPaginationContent, WabiPaginationEllipsis, WabiPaginationItem, WabiPaginationLink, WabiPaginationNext, WabiPaginationPrevious, WabiProgress,
  WabiSeparator, WabiSkeleton, WabiTable, WabiTableBody, WabiTableCaption, WabiTableCell, WabiTableContainer, WabiTableHead, WabiTableHeader,
  WabiTableRow,
} from "@wabikit/angular"

@Component({
  selector: "[pageBasics]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WabiAlert, WabiAlertDescription, WabiAlertTitle, WabiAvatar, WabiAvatarFallback, WabiBadge, WabiBreadcrumb, WabiBreadcrumbEllipsis,
    WabiBreadcrumbItem, WabiBreadcrumbLink, WabiBreadcrumbList, WabiBreadcrumbPage, WabiBreadcrumbSeparator, WabiButton, WabiCard, WabiCardContent,
    WabiCardDescription, WabiCardFooter, WabiCardHeader, WabiCardTitle, WabiDataTable, WabiDataTableCheckbox, WabiDataTableColumnHeader,
    WabiPagination, WabiPaginationContent, WabiPaginationEllipsis, WabiPaginationItem, WabiPaginationLink, WabiPaginationNext, WabiPaginationPrevious,
    WabiProgress, WabiSeparator, WabiSkeleton, WabiTable, WabiTableBody, WabiTableCaption, WabiTableCell, WabiTableContainer, WabiTableHead,
    WabiTableHeader, WabiTableRow,
  ],
  host: { class: "contents" },
  templateUrl: "./basics.html",
})
export class Basics {
  readonly people = [{ id: "1", name: "Ada" }, { id: "2", name: "Grace" }, { id: "3", name: "Alan" }]
  readonly selected = signal<string[]>([])
  readonly sorted = signal<"asc" | "desc" | undefined>(undefined)
}
