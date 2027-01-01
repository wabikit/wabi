use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        Card { class: "w-full max-w-sm",
            CardHeader {
                CardTitle { "Team plan" }
                CardDescription { "Billed every month." }
            }
            CardContent { "Five people can edit at the same time." }
            CardFooter {
                Button { "Change plan" }
            }
        }
    }
}
