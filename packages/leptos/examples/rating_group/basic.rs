use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let stars = RwSignal::new(3.5);

    view! {
        <RatingGroup value=stars name="stars" allow_half=true>
            <RatingGroupLabel>"Your rating: " {stars}</RatingGroupLabel>
            <RatingGroupControl />
        </RatingGroup>
    }
}
