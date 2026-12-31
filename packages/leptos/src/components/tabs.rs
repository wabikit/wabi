use leptos::{context::Provider, prelude::*};

use crate::{
    Model,
    class::merge,
    kinds,
    part::{expect, options, parts},
    recipes::tabs,
    zag::{Props, Zag, attach, optional},
};

options! {
    TabsVariant { Standard = "standard", Pill = "pill", Underline = "underline" }
    /// Whether the arrow keys open a tab, or only move to it.
    TabsActivation { Automatic = "automatic", Manual = "manual" }
}

#[derive(Clone, Copy)]
struct TabsContext {
    zag: Zag,
    value: Model<String>,
}
impl TabsContext {
    fn expect() -> Self {
        expect("Tabs")
    }
}

#[component]
pub fn Tabs(
    /// The value of the open tab.
    #[prop(optional, into)]
    value: Model<String>, #[prop(optional)] variant: TabsVariant,
    #[prop(optional)] activation: TabsActivation, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || Props::new().set("id", optional(id)).set("value", value.get()).set("activationMode", activation.as_str());
    let zag = Zag::new(kinds::tabs, None, props, move |_, tab| value.set(tab.as_string().unwrap_or_default()));
    view! {
        <Provider value=TabsContext { zag, value }>
            <div use:attach=zag.part("root") data-variant=variant.as_str() class=move || merge(tabs::ROOT, class)>{children()}</div>
        </Provider>
    }
}
parts! {
    /// Give it an `attr:aria-label`.
    TabsList = div tabs::LIST, TabsContext "list";
}
#[component]
pub fn TabsTrigger(
    #[prop(into)] value: String, #[prop(optional, into)] disabled: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let TabsContext { zag, value: open } = TabsContext::expect();
    let selected = open.get_untracked() == value;
    let props = move || Props::new().set("value", &*value).set("disabled", disabled.get());
    view! {
        <button
            type="button"
            role="tab"
            aria-selected=selected.to_string()
            use:attach=zag.part_with("trigger", props)
            class=move || merge(tabs::TRIGGER, class)
        >
            {children()}
        </button>
    }
}
#[component]
pub fn TabsContent(
    #[prop(into)] value: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let TabsContext { zag, value: open } = TabsContext::expect();
    let hidden = open.get_untracked() != value;
    let props = move || Props::new().set("value", &*value);
    view! {
        <div role="tabpanel" hidden=hidden use:attach=zag.part_with("content", props) class=move || merge(tabs::CONTENT, class)>
            {children()}
        </div>
    }
}
