use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let sizes = use_signal(|| vec![30.0, 70.0]);
    let panels = vec![SplitterLimits::new("list").min(20.0), SplitterLimits::new("detail").min(30.0)];

    rsx! {
        div { class: "h-48",
            Splitter {
                size: sizes,
                panels,
                class: "rounded-md border border-border",
                SplitterPanel { id: "list", class: "p-4 text-sm", "List" }
                SplitterResizeTrigger { id: "list:detail", aria_label: "Resize the list" }
                SplitterPanel { id: "detail", class: "p-4 text-sm", "Detail" }
            }
        }
    }
}
