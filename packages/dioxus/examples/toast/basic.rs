use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let save = |_| {
        show_toast("Changes saved");
    };
    let invite = |_| {
        show_toast(Toast::new("Invite sent").description("Grace has 7 days to accept.").appearance(ToastAppearance::Success));
    };

    rsx! {
        div { class: "flex flex-wrap gap-3",
            Button { onclick: save, "Save" }
            Button { appearance: ButtonAppearance::Outline, onclick: invite, "Invite" }
        }
        // Once per app, for example in the root component
        Toaster { placement: ToasterPlacement::BottomRight }
    }
}
