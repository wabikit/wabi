use leptos::prelude::*;

pub use crate::recipes::alert::Appearance as AlertAppearance;
use crate::{class::merge, part::parts, recipes::alert};

#[component]
pub fn Alert(
    #[prop(optional, into)] appearance: Signal<AlertAppearance>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! {
        <div role="alert" class=move || merge(&format!("{} {}", alert::ROOT, appearance.get().class()), class)>
            {children()}
        </div>
    }
}

parts! {
    AlertTitle = h5 alert::TITLE;
    AlertDescription = div alert::DESCRIPTION;
}
