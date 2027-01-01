use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut people = use_signal(|| vec![("1", "Ada", "Admin"), ("2", "Grace", "Editor"), ("3", "Alan", "Editor")]);
    let selected = use_signal(Vec::<String>::new);
    let mut sorted = use_signal(|| None);
    let sort = move |_| {
        let ascending = sorted() != Some(SortOrder::Ascending);
        sorted.set(Some(if ascending { SortOrder::Ascending } else { SortOrder::Descending }));
        people.write().sort_by_key(|person| person.1);
        if !ascending {
            people.write().reverse();
        }
    };
    let aria_sort = sorted().map(|order| match order {
        SortOrder::Ascending => "ascending",
        SortOrder::Descending => "descending",
    });

    rsx! {
        DataTable { selected,
            TableContainer {
                Table {
                    TableHeader {
                        TableRow {
                            TableHead { class: "w-10",
                                DataTableCheckbox { select_all: true }
                            }
                            TableHead { aria_sort,
                                DataTableColumnHeader { sorted: sorted(), onclick: sort, "Name" }
                            }
                            TableHead { "Role" }
                        }
                    }
                    TableBody {
                        for (id, name, role) in people() {
                            TableRow { key: "{id}",
                                TableCell {
                                    DataTableCheckbox { value: id, row_label: name }
                                }
                                TableCell { "{name}" }
                                TableCell { "{role}" }
                            }
                        }
                    }
                }
            }
        }
        p { class: "mt-4 text-sm text-muted-foreground", "{selected.len()} selected" }
    }
}
