use js_sys::Array;
use leptos::{context::Provider, prelude::*};
use wasm_bindgen::JsValue;

use super::checkbox::HIDDEN;
use crate::{
    Model,
    class::merge,
    floating::{Floating, anchored},
    icon::{CHECK, CHEVRON_DOWN, Icon},
    part::expect,
    recipes::select,
    zag::{Props, Zag, attach, optional},
};

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct SelectOption {
    pub value: String,
    pub label: String,
    pub disabled: bool,
}

impl SelectOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> Self {
        Self { value: value.into(), label: label.into(), disabled: false }
    }
    pub fn disabled(self) -> Self {
        Self { disabled: true, ..self }
    }
}

#[derive(Clone, Copy)]
struct SelectContext {
    zag: Zag,
    items: Signal<Vec<SelectOption>>,
    value: Model<String>,
    placeholder: Signal<String>,
}

impl SelectContext {
    fn expect() -> Self {
        expect("Select")
    }
    fn label(&self, value: &str) -> Option<String> {
        self.items.with(|items| items.iter().find(|item| item.value == value).map(|item| item.label.clone()))
    }
}

/// Pick one option of a list. An empty `value` means nothing is selected.
#[component]
pub fn Select(
    #[prop(into)] items: Signal<Vec<SelectOption>>, #[prop(optional, into)] value: Model<String>,
    #[prop(default = "Select an option".into(), into)] placeholder: Signal<String>,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>, #[prop(optional, into)] disabled: Signal<bool>,
    /// Moves the content under `<body>`.
    #[prop(default = true)]
    portal: bool, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let zag = Zag::new(
        "select",
        None,
        move || {
            let list = items.with(|items| {
                items
                    .iter()
                    .map(|item| {
                        JsValue::from(Props::new().set("value", &*item.value).set("label", &*item.label).set("disabled", item.disabled))
                    })
                    .collect::<Array>()
            });
            Props::new()
                .set("id", optional(id))
                .set("items", list)
                .set("value", value.get())
                .set("name", optional(name))
                .set("disabled", disabled.get())
                .set("portal", portal)
        },
        move |_, chosen| value.set(chosen.as_string().unwrap_or_default()),
    );
    // The real <select> submits the value. With nothing selected Zag leaves it
    // empty and the field would be missing: submit "" instead, like a native one.
    let empty_field = move || {
        (value.get().is_empty())
            .then(|| name.get())
            .flatten()
            .map(|name| view! { <input type="hidden" name=name value="" disabled=disabled /> })
    };
    let options = move || {
        items
            .get()
            .into_iter()
            .map(|item| {
                let selected = {
                    let option = item.value.clone();
                    move || value.get() == option
                };
                view! { <option value=item.value selected=selected.clone() prop:selected=selected>{item.label}</option> }
            })
            .collect_view()
    };
    view! {
        <Provider value=SelectContext { zag, items, value, placeholder }>
            <div use:attach=zag.part("root") class=move || merge(select::ROOT, class)>
                <select use:attach=zag.part("hiddenSelect") aria-hidden="true" tabindex="-1" name=move || name.get() style=HIDDEN>
                    <option value=""></option>
                    {options}
                </select>
                {empty_field}
                {children()}
            </div>
        </Provider>
    }
}

/// Give it an `attr:aria-label`: the visible text is the selected value, not a name.
#[component]
pub fn SelectTrigger(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let SelectContext { zag, .. } = SelectContext::expect();
    view! {
        <button type="button" role="combobox" use:attach=zag.part("trigger") class=move || merge(select::TRIGGER, class)>
            {children()}
            <span use:attach=zag.part("indicator") class=select::TRIGGER_INDICATOR>
                <Icon path=CHEVRON_DOWN class="h-4 w-4" />
            </span>
        </button>
    }
}

/// The label of the selected option, or the placeholder.
#[component]
pub fn SelectValue(#[prop(optional, into)] class: MaybeProp<String>) -> impl IntoView {
    let context = SelectContext::expect();
    let text = move || context.label(&context.value.get()).unwrap_or_else(|| context.placeholder.get());
    view! { <span use:attach=context.zag.part("valueText") class=move || merge(select::VALUE, class)>{text}</span> }
}

#[component]
pub fn SelectContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let SelectContext { zag, .. } = SelectContext::expect();
    // The content is the listbox and holds the focus. A focusable <ul> with list
    // semantics in between would cut the options off from it.
    let content = view! {
        <div use:attach=zag.part("content") role="listbox" data-state="closed" inert hidden class=move || merge(select::CONTENT, class)>
            <ul role="presentation" class=select::LIST>
                {children()}
            </ul>
        </div>
    };
    Floating::new(content, move |content| anchored(zag, select::POSITIONER, content))
}

/// Shows the label of its option in `items`, unless it has children.
#[component]
pub fn SelectItem(
    #[prop(into)] value: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let context = SelectContext::expect();
    let part = |name| {
        let value = value.clone();
        context.zag.part_with(name, move || Props::new().set("value", &*value))
    };
    let (item, indicator, text) = (part("item"), part("itemIndicator"), part("itemText"));
    let selected = context.value.get_untracked() == value;
    view! {
        <li use:attach=item role="option" class=move || merge(select::ITEM, class)>
            <span use:attach=indicator hidden=!selected class=select::ITEM_INDICATOR>
                <Icon path=CHECK class="h-4 w-4" />
            </span>
            <span use:attach=text>
                {match children {
                    Some(children) => children().into_any(),
                    None => (move || context.label(&value)).into_any(),
                }}
            </span>
        </li>
    }
}

/// Heading inside the list; a listbox may not own a bare `<li>`.
#[component]
pub fn SelectLabel(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <li role="presentation" class=move || merge(select::LABEL, class)>{children()}</li> }
}
