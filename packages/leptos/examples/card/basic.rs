use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <Card class="w-full max-w-sm">
            <CardHeader>
                <CardTitle>"Team plan"</CardTitle>
                <CardDescription>"Billed every month."</CardDescription>
            </CardHeader>
            <CardContent>"Five people can edit at the same time."</CardContent>
            <CardFooter>
                <Button>"Change plan"</Button>
            </CardFooter>
        </Card>
    }
}
