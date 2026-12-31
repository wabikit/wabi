use leptos::{ev::MouseEvent, prelude::*};
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let page = RwSignal::new(2);
    // Or give each link the address of its page and leave out the listener.
    let go = move |event: MouseEvent, number: i32| {
        event.prevent_default();
        page.set(number.clamp(1, 3));
    };

    view! {
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious href="#" on:click=move |event| go(event, page.get() - 1) />
                </PaginationItem>
                {(1..=3)
                    .map(|number| {
                        view! {
                            <PaginationItem>
                                <PaginationLink
                                href="#"
                                    active=Signal::derive(move || page.get() == number)
                                    on:click=move |event| go(event, number)
                                >
                                    {number}
                                </PaginationLink>
                            </PaginationItem>
                        }
                    })
                    .collect_view()}
                <PaginationItem>
                    <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                    <PaginationNext href="#" on:click=move |event| go(event, page.get() + 1) />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    }
}
