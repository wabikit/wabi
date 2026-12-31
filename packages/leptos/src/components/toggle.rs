use leptos::{context::Provider, prelude::*};

pub use crate::recipes::toggle::{Appearance as ToggleAppearance, Size as ToggleSize};
use crate::{
    Model,
    class::merge,
    kinds,
    part::{context, hidden_fields},
    recipes::{toggle, toggle_group},
    zag::{Props, Zag, attach, optional, strings},
};

/// A button that stays pressed.
#[component]
pub fn Toggle(
    #[prop(optional, into)] pressed: Model<bool>, #[prop(optional, into)] appearance: Signal<ToggleAppearance>,
    #[prop(optional, into)] size: Signal<ToggleSize>, #[prop(optional, into)] disabled: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || Props::new().set("pressed", pressed.get()).set("disabled", disabled.get());
    let zag = Zag::new(kinds::toggle, None, props, move |_, value| pressed.set(value.is_truthy()));
    let class = move || merge(&format!("{} {} {}", toggle::ROOT, appearance.get().class(), size.get().class()), class);
    let state = pressed.get_untracked();
    view! {
        <button
            type="button"
            use:attach=zag.part("root")
            aria-pressed=state.to_string()
            data-state=if state { "on" } else { "off" }
            class=class
        >
            {children()}
        </button>
    }
}

context!(ToggleGroupContext, "ToggleGroup");

/// Give it an `attr:aria-label`.
#[component]
pub fn ToggleGroup(
    /// The pressed values.
    #[prop(optional, into)]
    value: Model<Vec<String>>,
    /// Lets several stay pressed.
    #[prop(optional)]
    multiple: bool,
    /// Submits them with a form, as `name[]` when there can be several.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props =
        move || Props::new().set("id", optional(id)).set("value", value.get()).set("multiple", multiple).set("disabled", disabled.get());
    let zag = Zag::new(kinds::toggle_group, None, props, move |_, pressed| value.set(strings(pressed)));
    let fields = move || {
        let Some(name) = name.get() else { return Vec::new() };
        let name = if multiple { format!("{name}[]") } else { name };
        value.get().into_iter().map(|value| (name.clone(), value)).collect()
    };
    view! {
        <Provider value=ToggleGroupContext { zag }>
            <div use:attach=zag.part("root") class=move || merge(toggle_group::ROOT, class)>{children()} {hidden_fields(fields, disabled)}</div>
        </Provider>
    }
}
#[component]
pub fn ToggleGroupItem(
    #[prop(into)] value: String, #[prop(optional, into)] disabled: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let ToggleGroupContext { zag } = ToggleGroupContext::expect();
    let props = move || Props::new().set("value", &*value).set("disabled", disabled.get());
    view! {
        <button type="button" use:attach=zag.part_with("item", props) class=move || merge(toggle_group::ITEM, class)>
            {children()}
        </button>
    }
}
