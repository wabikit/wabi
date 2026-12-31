use leptos::prelude::*;

pub(crate) const CHECK: &str = "M20 6 9 17l-5-5";
pub(crate) const CALENDAR: &str = "M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 10h18";
pub(crate) const CHEVRON_DOWN: &str = "m6 9 6 6 6-6";
pub(crate) const CHEVRON_LEFT: &str = "m15 18-6-6 6-6";
pub(crate) const CHEVRON_RIGHT: &str = "m9 18 6-6-6-6";
pub(crate) const CHEVRON_UP: &str = "m18 15-6-6-6 6";
pub(crate) const DOT: &str = "M12 12h.01";
pub(crate) const DOTS: &str = "M12 12h.01M19 12h.01M5 12h.01";
pub(crate) const FILE: &str = "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4";
pub(crate) const FOLDER: &str =
    "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z";
pub(crate) const FOLDER_OPEN: &str = "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2";
pub(crate) const PANEL: &str = "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 3v18";
pub(crate) const SORT: &str = "m8 9 4-4 4 4M16 15l-4 4-4-4";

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
            stroke-width=match path {
                DOT => "12",
                DOTS => "3",
                _ => "2",
            }
        >
            <path d=path></path>
        </svg>
    }
}
