use leptos::prelude::*;

pub(crate) const CHECK: &str = "M20 6 9 17l-5-5";
pub(crate) const CHEVRON_DOWN: &str = "m6 9 6 6 6-6";
pub(crate) const CHEVRON_RIGHT: &str = "m9 18 6-6-6-6";
pub(crate) const DOT: &str = "M12 12h.01";

#[component]
pub(crate) fn Icon(path: &'static str, class: &'static str) -> impl IntoView {
    view! {
        <svg
            class=class
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width=if path == DOT { "12" } else { "2" }
        >
            <path d=path></path>
        </svg>
    }
}
