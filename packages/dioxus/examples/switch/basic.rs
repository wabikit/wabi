use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let alerts = use_signal(|| true);

    rsx! {
        Switch { checked: alerts, name: "alerts", "Email alerts" }
    }
}
