use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="grid max-w-lg gap-4">
            <Alert>
                <AlertTitle>"Update available"</AlertTitle>
                <AlertDescription>"Restart the app to use the new version."</AlertDescription>
            </Alert>
            <Alert appearance=AlertAppearance::Destructive>
                <AlertTitle>"Payment failed"</AlertTitle>
                <AlertDescription>"Your card was declined. Try another one."</AlertDescription>
            </Alert>
        </div>
    }
}
