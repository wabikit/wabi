use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let fruit = use_signal(String::new);
    let fruits =
        vec![SelectOption::new("apple", "Apple"), SelectOption::new("banana", "Banana"), SelectOption::new("cherry", "Cherry").disabled()];

    rsx! {
        Select {
            items: fruits.clone(),
            value: fruit,
            name: "fruit",
            placeholder: "Choose a fruit",
            class: "w-72",
            SelectTrigger { aria_label: "Fruit", SelectValue {} }
            SelectContent {
                for item in fruits {
                    SelectItem { key: "{item.value}", value: item.value }
                }
            }
        }
    }
}
