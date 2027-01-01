use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "grid max-w-lg gap-4",
            Alert {
                AlertTitle { "Update available" }
                AlertDescription { "Restart the app to use the new version." }
            }
            Alert { appearance: AlertAppearance::Destructive,
                AlertTitle { "Payment failed" }
                AlertDescription { "Your card was declined. Try another one." }
            }
        }
    }
}
