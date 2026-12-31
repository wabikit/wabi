use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let email = RwSignal::new(String::new());
    let can_edit = RwSignal::new(true);

    view! {
        <Card>
            <CardHeader>
                <CardTitle>"Invite a teammate"</CardTitle>
                <CardDescription>"They get a link by email."</CardDescription>
            </CardHeader>
            <CardContent class="grid gap-3">
                <Label r#for="email">"Email"</Label>
                <Input value=email attr:id="email" attr:r#type="email" />
                <Checkbox checked=can_edit name="edit">"Can edit"</Checkbox>
            </CardContent>
            <CardFooter>
                <Button>"Send invite"</Button>
            </CardFooter>
        </Card>
    }
}
