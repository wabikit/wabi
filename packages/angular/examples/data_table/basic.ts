import { Component, signal } from "@angular/core"
import {
  WabiDataTable, WabiDataTableCheckbox, WabiDataTableColumnHeader, WabiTable, WabiTableBody,
  WabiTableCell, WabiTableContainer, WabiTableHead, WabiTableHeader, WabiTableRow,
} from "@wabikit/angular"

@Component({
  selector: "data-table-example",
  imports: [
    WabiDataTable, WabiDataTableCheckbox, WabiDataTableColumnHeader, WabiTable, WabiTableBody,
    WabiTableCell, WabiTableContainer, WabiTableHead, WabiTableHeader, WabiTableRow,
  ],
  template: `
    <div wabiDataTable [(selected)]="selected">
      <div wabiTableContainer>
        <table wabiTable>
          <thead wabiTableHeader>
            <tr wabiTableRow>
              <th wabiTableHead class="w-10"><input wabiDataTableCheckbox selectAll /></th>
              <th wabiTableHead [attr.aria-sort]="sorted() ? sorted() + 'ending' : null">
                <button wabiDataTableColumnHeader [sorted]="sorted()" (click)="sort()">Name</button>
              </th>
              <th wabiTableHead>Role</th>
            </tr>
          </thead>
          <tbody wabiTableBody>
            @for (person of people(); track person.id) {
              <tr wabiTableRow>
                <td wabiTableCell><input wabiDataTableCheckbox [value]="person.id" [rowLabel]="person.name" /></td>
                <td wabiTableCell>{{ person.name }}</td>
                <td wabiTableCell>{{ person.role }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
    <p class="mt-4 text-sm text-muted-foreground">{{ selected().length }} selected</p>
  `,
})
export default class DataTableExample {
  readonly people = signal([
    { id: "1", name: "Ada", role: "Admin" },
    { id: "2", name: "Grace", role: "Editor" },
    { id: "3", name: "Alan", role: "Editor" },
  ])
  readonly selected = signal<string[]>([])
  readonly sorted = signal<"asc" | "desc" | undefined>(undefined)

  sort() {
    this.sorted.set(this.sorted() === "asc" ? "desc" : "asc")
    const direction = this.sorted() === "asc" ? 1 : -1
    this.people.update((people) => [...people].sort((a, b) => direction * a.name.localeCompare(b.name)))
  }
}
