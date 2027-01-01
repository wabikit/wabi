use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let invoices = [("INV-001", "Paid", "$250.00"), ("INV-002", "Pending", "$150.00")];

    rsx! {
        TableContainer {
            Table {
                TableCaption { "Recent invoices" }
                TableHeader {
                    TableRow {
                        TableHead { "Invoice" }
                        TableHead { "Status" }
                        TableHead { class: "text-right", "Amount" }
                    }
                }
                TableBody {
                    for (id, status, amount) in invoices {
                        TableRow { key: "{id}",
                            TableCell { class: "font-medium", "{id}" }
                            TableCell { "{status}" }
                            TableCell { class: "text-right", "{amount}" }
                        }
                    }
                }
            }
        }
    }
}
