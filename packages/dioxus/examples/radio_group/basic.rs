use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let plan = use_signal(|| "free".to_string());

    rsx! {
        RadioGroup { value: plan, name: "plan", aria_label: "Plan",
            RadioGroupItem { value: "free", "Free" }
            RadioGroupItem { value: "pro", "Pro" }
            RadioGroupItem { value: "team", disabled: true, "Team" }
        }
    }
}
