use leptos::{context::Provider, prelude::*};
use wasm_bindgen::JsValue;

use crate::{
    Model,
    class::merge,
    kinds,
    part::{expect, hidden_fields, parts},
    recipes::tags_input,
    zag::{Props, Zag, attach, optional, strings},
};

#[derive(Clone, Copy)]
struct TagsContext {
    zag: Zag,
    value: Model<Vec<String>>,
}
impl TagsContext {
    fn expect() -> Self {
        expect("TagsInput")
    }
}

/// Without children it is only the field: name it with `aria_label`.
#[component]
pub fn TagsInput(
    #[prop(optional, into)] value: Model<Vec<String>>, #[prop(optional, into)] max: Option<u32>,
    /// Lets a double click change a tag.
    #[prop(default = true)]
    editable: bool,
    /// Submits each one as `name[]`.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] placeholder: String,
    #[prop(optional, into)] aria_label: MaybeProp<String>, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", value.get())
            .set("max", max.map_or(JsValue::UNDEFINED, JsValue::from))
            .set("editable", editable)
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::tags_input, None, props, move |_, tags| value.set(strings(tags)));
    let fields = move || {
        let Some(name) = name.get() else { return Vec::new() };
        value.get().into_iter().map(|tag| (format!("{name}[]"), tag)).collect()
    };
    let content = move || match children {
        Some(children) => children(),
        None => view! {
            <TagsInputControl>
                <TagsInputInput placeholder attr:aria-label=move || aria_label.get() />
            </TagsInputControl>
        }
        .into_any(),
    };
    view! {
        <Provider value=TagsContext { zag, value }>
            <div use:attach=zag.part("root") class=move || merge(tags_input::ROOT, class)>{content()} {hidden_fields(fields, disabled)}</div>
        </Provider>
    }
}
parts! {
    TagsInputLabel = label tags_input::LABEL, TagsContext "label";
}
/// Shows the tags, then its children: the TagsInputInput.
#[component]
pub fn TagsInputControl(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let TagsContext { zag, value } = TagsContext::expect();
    let tag = move |(index, tag): (usize, String)| {
        let own = tag.clone();
        let part = move |name| {
            let own = own.clone();
            zag.part_with(name, move || Props::new().set("value", &*own).set("index", index as u32))
        };
        view! {
            <span use:attach=part("item") class=tags_input::ITEM>
                <span use:attach=part("itemPreview") class="inline-flex items-center gap-1">
                    <span use:attach=part("itemText")>{tag}</span>
                    <button type="button" use:attach=part("itemDelete") class=tags_input::ITEM_DELETE>
                        "×"
                    </button>
                </span>
                <input use:attach=part("itemInput") hidden class=tags_input::ITEM_INPUT />
            </span>
        }
    };
    let tags = move || value.get().into_iter().enumerate().collect::<Vec<_>>();
    view! {
        <div use:attach=zag.part("control") class=move || merge(tags_input::CONTROL, class)>
            <For each=tags key=Clone::clone children=tag />
            {children()}
        </div>
    }
}
/// Without a TagsInputLabel, give it an `attr:aria-label`.
#[component]
pub fn TagsInputInput(
    #[prop(optional, into)] placeholder: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let TagsContext { zag, .. } = TagsContext::expect();
    view! { <input use:attach=zag.part("input") placeholder=placeholder class=move || merge(tags_input::INPUT, class) /> }
}
#[component]
pub fn TagsInputError(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <p role="alert" class=move || merge(tags_input::ERROR, class)>{children()}</p> }
}
