use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let invoices = [("INV-001", "Paid", "$250.00"), ("INV-002", "Pending", "$150.00")];

    view! {
        <TableContainer>
            <Table>
                <TableCaption>"Recent invoices"</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>"Invoice"</TableHead>
                        <TableHead>"Status"</TableHead>
                        <TableHead class="text-right">"Amount"</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {invoices
                        .map(|(id, status, amount)| {
                            view! {
                                <TableRow>
                                    <TableCell class="font-medium">{id}</TableCell>
                                    <TableCell>{status}</TableCell>
                                    <TableCell class="text-right">{amount}</TableCell>
                                </TableRow>
                            }
                        })
                        .collect_view()}
                </TableBody>
            </Table>
        </TableContainer>
    }
}
