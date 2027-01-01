use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let email = use_signal(String::new);
    let mut error = use_signal(String::new);
    let submit = move |event: FormEvent| {
        event.prevent_default();
        let valid = email.read().contains('@');
        error.set(if valid { "" } else { "Write an email address with an @." }.to_string());
    };

    rsx! {
        Form { class: "max-w-sm", onsubmit: submit,
            FormField {
                FormLabel { r#for: "signup-email", "Email" }
                Input {
                    value: email,
                    invalid: !error.read().is_empty(),
                    id: "signup-email",
                    name: "email",
                    r#type: "email",
                    aria_describedby: "signup-help signup-error",
                }
                FormDescription { id: "signup-help", "We only write about your account." }
                FormMessage { text: error(), id: "signup-error" }
            }
            Button { "Create account" }
        }
    }
}
