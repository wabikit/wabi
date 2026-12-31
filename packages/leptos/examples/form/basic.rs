use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let email = RwSignal::new(String::new());
    let error = RwSignal::new(String::new());
    let submit = move |event: leptos::ev::SubmitEvent| {
        event.prevent_default();
        let valid = email.read().contains('@');
        error.set(if valid { "" } else { "Write an email address with an @." }.to_string());
    };

    view! {
        <Form class="max-w-sm" on:submit=submit>
            <FormField>
                <FormLabel r#for="signup-email">"Email"</FormLabel>
                <Input
                    value=email
                    invalid=Signal::derive(move || !error.read().is_empty())
                    attr:id="signup-email"
                    attr:name="email"
                    attr:r#type="email"
                    attr:aria-describedby="signup-help signup-error"
                />
                <FormDescription attr:id="signup-help">"We only write about your account."</FormDescription>
                <FormMessage text=error attr:id="signup-error" />
            </FormField>
            <Button>"Create account"</Button>
        </Form>
    }
}
