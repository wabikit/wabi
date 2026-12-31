use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let save = |_| {
        show_toast("Changes saved");
    };
    let invite = |_| {
        show_toast(Toast::new("Invite sent").description("Grace has 7 days to accept.").appearance(ToastAppearance::Success));
    };

    view! {
        <div class="flex flex-wrap gap-3">
            <Button on:click=save>"Save"</Button>
            <Button appearance=ButtonAppearance::Outline on:click=invite>"Invite"</Button>
        </div>

        // Once per app, for example in the root component
        <Toaster placement=ToasterPlacement::BottomRight />
    }
}
