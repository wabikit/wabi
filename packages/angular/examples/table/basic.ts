import { Component } from "@angular/core"
import {
  WabiTable, WabiTableBody, WabiTableCaption, WabiTableCell, WabiTableContainer, WabiTableHead,
  WabiTableHeader, WabiTableRow,
} from "@wabikit/angular"

@Component({
  selector: "table-example",
  imports: [
    WabiTable, WabiTableBody, WabiTableCaption, WabiTableCell, WabiTableContainer,
    WabiTableHead, WabiTableHeader, WabiTableRow,
  ],
  template: `
    <div wabiTableContainer>
      <table wabiTable>
        <caption wabiTableCaption>Recent invoices</caption>
        <thead wabiTableHeader>
          <tr wabiTableRow>
            <th wabiTableHead>Invoice</th>
            <th wabiTableHead>Status</th>
            <th wabiTableHead class="text-right">Amount</th>
          </tr>
        </thead>
        <tbody wabiTableBody>
          @for (invoice of invoices; track invoice.id) {
            <tr wabiTableRow>
              <td wabiTableCell class="font-medium">{{ invoice.id }}</td>
              <td wabiTableCell>{{ invoice.status }}</td>
              <td wabiTableCell class="text-right">{{ invoice.amount }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export default class TableExample {
  readonly invoices = [
    { id: "INV-001", status: "Paid", amount: "$250.00" },
    { id: "INV-002", status: "Pending", amount: "$150.00" },
  ]
}
