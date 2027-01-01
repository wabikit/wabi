use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let tab = use_signal(|| "account".to_string());

    rsx! {
        Tabs { value: tab, class: "max-w-md",
            TabsList { aria_label: "Settings",
                TabsTrigger { value: "account", "Account" }
                TabsTrigger { value: "password", "Password" }
            }
            TabsContent { value: "account", "Change your name and email." }
            TabsContent { value: "password", "Choose a new password." }
        }
    }
}
