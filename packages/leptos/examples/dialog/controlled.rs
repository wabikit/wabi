use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let open = RwSignal::new(false);

    view! {
        <Button appearance=ButtonAppearance::Outline on:click=move |_| open.set(true)>
            "Open from code"
        </Button>
        <Dialog open>
            <DialogContent>
                <DialogTitle>"Opened with a signal"</DialogTitle>
                <DialogDescription>"Set it to false to close the dialog."</DialogDescription>
                <DialogFooter>
                    <Button on:click=move |_| open.set(false)>"Close"</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    }
}
