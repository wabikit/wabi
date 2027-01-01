use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let stars = use_signal(|| 3.5);

    rsx! {
        RatingGroup { value: stars, name: "stars", allow_half: true,
            RatingGroupLabel { "Your rating: {stars}" }
            RatingGroupControl {}
        }
    }
}
