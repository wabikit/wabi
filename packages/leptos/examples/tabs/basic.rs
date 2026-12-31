use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let tab = RwSignal::new("account".to_string());

    view! {
        <Tabs value=tab class="max-w-md">
            <TabsList attr:aria-label="Settings">
                <TabsTrigger value="account">"Account"</TabsTrigger>
                <TabsTrigger value="password">"Password"</TabsTrigger>
            </TabsList>
            <TabsContent value="account">"Change your name and email."</TabsContent>
            <TabsContent value="password">"Choose a new password."</TabsContent>
        </Tabs>
    }
}
