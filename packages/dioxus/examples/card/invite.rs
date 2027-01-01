use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let email = use_signal(String::new);
    let can_edit = use_signal(|| true);

    rsx! {
        Card {
            CardHeader {
                CardTitle { "Invite a teammate" }
                CardDescription { "They get a link by email." }
            }
            CardContent { class: "grid gap-3",
                Label { r#for: "email", "Email" }
                Input { value: email, id: "email", r#type: "email" }
                Checkbox { checked: can_edit, name: "edit", "Can edit" }
            }
            CardFooter {
                Button { "Send invite" }
            }
        }
    }
}
