use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut page = use_signal(|| 2);
    // Or give each link the address of its page and leave out the listener.
    let mut go = move |event: MouseEvent, number: i32| {
        event.prevent_default();
        page.set(number.clamp(1, 3));
    };

    rsx! {
        Pagination {
            PaginationContent {
                PaginationItem {
                    PaginationPrevious {
                        href: "#",
                        onclick: move |event| go(event, page() - 1),
                    }
                }
                for number in 1..=3 {
                    PaginationItem { key: "{number}",
                        PaginationLink {
                            href: "#",
                            active: page() == number,
                            onclick: move |event| go(event, number),
                            "{number}"
                        }
                    }
                }
                PaginationItem { PaginationEllipsis {} }
                PaginationItem {
                    PaginationNext {
                        href: "#",
                        onclick: move |event| go(event, page() + 1),
                    }
                }
            }
        }
    }
}
