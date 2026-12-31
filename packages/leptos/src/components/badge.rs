use leptos::prelude::*;

pub use crate::recipes::badge::Appearance as BadgeAppearance;
use crate::{class::merge, recipes::badge};

#[component]
pub fn Badge(
    #[prop(optional, into)] appearance: Signal<BadgeAppearance>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! {
        <span class=move || merge(&format!("{} {}", badge::ROOT, appearance.get().class()), class)>{children()}</span>
    }
}
