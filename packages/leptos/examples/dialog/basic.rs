use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let open = RwSignal::new(false);

    view! {
        <Dialog open>
            <DialogTrigger appearance=ButtonAppearance::Primary>"Edit profile"</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>"Edit profile"</DialogTitle>
                    <DialogDescription>"Other people see this name."</DialogDescription>
                </DialogHeader>
                <Input value="Ada Lovelace" attr:aria-label="Name" />
                <DialogFooter>
                    <DialogCancel>"Cancel"</DialogCancel>
                    <DialogAction on:click=move |_| open.set(false)>"Save"</DialogAction>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    }
}
