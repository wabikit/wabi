use dioxus::prelude::*;

pub(crate) const CHECK: &str = "M20 6 9 17l-5-5";
pub(crate) const CHEVRON_DOWN: &str = "m6 9 6 6 6-6";

#[component]
pub(crate) fn Icon(path: &'static str, class: &'static str) -> Element {
    rsx! {
        svg {
            class,
            "aria-hidden": "true",
            "focusable": "false",
            view_box: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            stroke_width: "2",
            path { d: path }
        }
    }
}
