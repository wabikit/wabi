use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let open = RwSignal::new(false);

    view! {
        <AlertDialog open>
            <AlertDialogTrigger appearance=ButtonAppearance::Destructive>"Delete project"</AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>"Delete this project?"</AlertDialogTitle>
                    <AlertDialogDescription>"Its files are removed for everyone."</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>"Keep it"</AlertDialogCancel>
                    <AlertDialogAction
                        appearance=ButtonAppearance::Destructive
                        on:click=move |_| open.set(false)
                    >
                        "Delete"
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    }
}
