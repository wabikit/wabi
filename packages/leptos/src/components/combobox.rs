use leptos::{context::Provider, prelude::*};

use super::select::{SelectOption, list};
use crate::{
    Model,
    class::merge,
    floating::{Floating, anchored},
    icon::{CHECK, CHEVRON_DOWN, Icon},
    kinds,
    part::{expect, hidden_field, parts},
    recipes::combobox,
    zag::{Props, Zag, attach, optional},
};

#[derive(Clone, Copy)]
struct ComboboxContext {
    zag: Zag,
    items: Signal<Vec<SelectOption>>,
}
impl ComboboxContext {
    fn expect() -> Self {
        expect("Combobox")
    }
}

/// An option picked by typing. An empty `value` means nothing is selected.
///
/// Typing filters `items` by label. For results of a server set `filter=false` and
/// replace `items` on `on_search`.
#[component]
pub fn Combobox(
    #[prop(into)] items: Signal<Vec<SelectOption>>, #[prop(optional, into)] value: Model<String>,
    #[prop(default = "Select an option...".into(), into)] placeholder: Signal<String>, #[prop(default = true)] filter: bool,
    /// Receives the text being typed.
    #[prop(optional, into)]
    on_search: Option<Callback<String>>,
    /// Moves the content under `<body>`.
    #[prop(default = true)]
    portal: bool,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("items", items.with(|items| list(items)))
            .set("value", value.get())
            .set("placeholder", placeholder.get())
            .set("filter", filter)
            .set("portal", portal)
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::combobox, None, props, move |name, event| {
        let text = event.as_string().unwrap_or_default();
        match (name, on_search) {
            ("value", _) => value.set(text),
            (_, Some(on_search)) => on_search.run(text),
            _ => {}
        }
    });
    view! {
        <Provider value=ComboboxContext { zag, items }>
            <div use:attach=zag.part("root") class=move || merge(combobox::ROOT, class)>
                {children()} {hidden_field(name, move || value.get(), disabled)}
            </div>
        </Provider>
    }
}
parts! {
    ComboboxLabel = label combobox::LABEL, ComboboxContext "label";
    ComboboxControl = div combobox::CONTROL, ComboboxContext "control";
}
/// Without a ComboboxLabel, give it an `attr:aria-label`.
#[component]
pub fn ComboboxInput(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ComboboxContext { zag, .. } = ComboboxContext::expect();
    view! { <input use:attach=zag.part("input") class=move || merge(combobox::INPUT, class) /> }
}
#[component]
pub fn ComboboxTrigger(
    #[prop(default = "Toggle options".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ComboboxContext { zag, .. } = ComboboxContext::expect();
    let props = move || Props::new().set("ariaLabel", &*aria_label);
    view! {
        <button type="button" use:attach=zag.part_with("trigger", props) class=move || merge(combobox::TRIGGER, class)>
            <Icon path=CHEVRON_DOWN class="h-4 w-4" />
        </button>
    }
}
/// Shows every item that matches, unless it has children.
#[component]
pub fn ComboboxContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let ComboboxContext { zag, items } = ComboboxContext::expect();
    let children = match children {
        Some(children) => children(),
        None => view! {
            <For each=move || items.get() key=|item| (item.value.clone(), item.label.clone()) let:item>
                <ComboboxItem value=item.value />
            </For>
        }
        .into_any(),
    };
    let content = view! {
        <ul use:attach=zag.part("content") role="listbox" data-state="closed" inert hidden class=move || merge(combobox::CONTENT, class)>
            {children}
        </ul>
    };
    Floating::new(content, move |content| anchored(zag, combobox::POSITIONER, content))
}
/// Shows the label of its option in `items`, unless it has children.
#[component]
pub fn ComboboxItem(
    #[prop(into)] value: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let ComboboxContext { zag, items } = ComboboxContext::expect();
    let part = |name| {
        let value = value.clone();
        zag.part_with(name, move || Props::new().set("value", &*value))
    };
    let (item, text, indicator) = (part("item"), part("itemText"), part("itemIndicator"));
    let label = move || items.with(|items| items.iter().find(|item| item.value == value).map(|item| item.label.clone()));
    view! {
        <li use:attach=item role="option" class=move || merge(combobox::ITEM, class)>
            <span use:attach=text>
                {match children {
                    Some(children) => children(),
                    None => label.into_any(),
                }}
            </span>
            <span use:attach=indicator hidden class=combobox::ITEM_INDICATOR>
                <Icon path=CHECK class="h-4 w-4" />
            </span>
        </li>
    }
}

fn status(recipe: &'static str, class: MaybeProp<String>, children: Children) -> impl IntoView {
    view! { <div aria-live="polite" aria-atomic="true" class=move || merge(recipe, class)>{children()}</div> }
}
/// Place it outside ComboboxContent, inside a `<Show>`.
#[component]
pub fn ComboboxLoading(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
    status("px-2 py-1.5 text-sm text-muted-foreground", class, children)
}
/// Place it outside ComboboxContent, inside a `<Show>`.
#[component]
pub fn ComboboxError(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
    status("px-2 py-1.5 text-sm text-destructive", class, children)
}
