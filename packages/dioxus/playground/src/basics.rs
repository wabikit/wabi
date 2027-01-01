use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Basics() -> Element {
    let mut people = use_signal(|| vec![("1", "Ada"), ("2", "Grace"), ("3", "Alan")]);
    let selected = use_signal(Vec::<String>::new);
    let mut sorted = use_signal(|| None);
    let sort = move |_| {
        sorted.set(Some(if sorted() == Some(SortOrder::Ascending) { SortOrder::Descending } else { SortOrder::Ascending }));
    };
    rsx! {
        Alert {
            AlertTitle { "Heads up" }
            AlertDescription { "Something happened." }
        }
        div { class: "flex items-center gap-4",
            Avatar {
                AvatarFallback { "AL" }
            }
            Badge { "New" }
            Badge { appearance: BadgeAppearance::Secondary, "Beta" }
            Separator { orientation: Orientation::Vertical, class: "h-6" }
            Skeleton { class: "h-6 w-32" }
        }
        Breadcrumb {
            BreadcrumbList {
                BreadcrumbItem {
                    BreadcrumbLink { href: "#", "Home" }
                }
                BreadcrumbSeparator {}
                BreadcrumbItem {
                    BreadcrumbEllipsis {}
                }
                BreadcrumbSeparator {}
                BreadcrumbItem {
                    BreadcrumbPage { "Dioxus" }
                }
            }
        }
        Card {
            CardHeader {
                CardTitle { "Plan" }
                CardDescription { "Your usage" }
            }
            CardContent {
                Progress { value: 30, aria_label: "Usage" }
            }
            CardFooter {
                Button { "Upgrade" }
            }
        }
        Separator { decorative: false }
        Pagination {
            PaginationContent {
                PaginationItem {
                    PaginationPrevious { href: "#" }
                }
                PaginationItem {
                    PaginationLink { href: "#", "1" }
                }
                PaginationItem {
                    PaginationLink { href: "#", active: true, "2" }
                }
                PaginationItem {
                    PaginationEllipsis {}
                }
                PaginationItem {
                    PaginationNext { href: "#" }
                }
            }
        }
        DataTable { selected,
            TableContainer {
                Table {
                    TableCaption { "People" }
                    TableHeader {
                        TableRow {
                            TableHead {
                                DataTableCheckbox { select_all: true }
                            }
                            TableHead {
                                DataTableColumnHeader { sorted: sorted(), onclick: sort, "Name" }
                            }
                        }
                    }
                    TableBody {
                        for (id, name) in people() {
                            TableRow { key: "{id}", "data-testid": "row-{id}",
                                TableCell {
                                    DataTableCheckbox { value: id, row_label: name }
                                }
                                TableCell { {name} }
                            }
                        }
                    }
                    TableFooter {
                        TableRow {
                            TableCell { colspan: 2, "{people.len()} people" }
                        }
                    }
                }
            }
        }
        Button { class: "w-fit", onclick: move |_| _ = people.write().pop(), "Remove the last" }
        output { "data-testid": "selected", {selected.read().join(",")} }
    }
}
