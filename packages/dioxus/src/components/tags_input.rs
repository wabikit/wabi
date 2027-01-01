use dioxus::prelude::*;

use crate::{
    Model,
    class::merge,
    kinds,
    model::{Bound, use_model},
    part::{expect, hidden_fields, parts},
    recipes::tags_input,
    zag::{Props, Zag, strings, use_part, use_zag},
};

#[derive(Clone, Copy)]
struct TagsContext {
    zag: Zag,
    value: Bound<Vec<String>>,
}
impl TagsContext {
    fn expect() -> Self {
        expect("TagsInput")
    }
}

/// Without children it is only the field: name it with `aria_label`.
#[component]
pub fn TagsInput(
    #[props(default, into)] value: Model<Vec<String>>, #[props(default)] max: Option<u32>,
    /// Lets a double click change a tag.
    #[props(default = true)]
    editable: bool,
    /// Submits each one as `name[]`.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(default, into)] placeholder: String, #[props(into)] aria_label: Option<String>, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let value = use_model(value);
    let tags = value.get();
    let props = Props::new().set("id", id).set("value", tags.clone()).set("max", max).set("editable", editable).set("disabled", disabled);
    let zag = use_zag(kinds::tags_input, None, props, move |_, tags| value.set(strings(tags)));
    use_context_provider(|| TagsContext { zag, value });
    let onmounted = use_part(zag, "root", Props::new());
    let fields = name.map_or_else(Vec::new, |name| tags.into_iter().map(|tag| (format!("{name}[]"), tag)).collect());
    let content = children.unwrap_or_else(|| {
        rsx! {
            TagsInputControl {
                TagsInputInput { placeholder, aria_label }
            }
        }
    });
    rsx! { div { onmounted, class: merge(tags_input::ROOT, &class), ..attributes, {content} {hidden_fields(fields, disabled)} } }
}
parts! {
    TagsInputLabel = label tags_input::LABEL, TagsContext "label";
}
/// Shows the tags, then its children: the TagsInputInput.
#[component]
pub fn TagsInputControl(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let TagsContext { zag, value } = TagsContext::expect();
    let onmounted = use_part(zag, "control", Props::new());
    rsx! {
        div { onmounted, class: merge(tags_input::CONTROL, &class), ..attributes,
            for (index, tag) in (0..).zip(value.get()) {
                Tag { key: "{index}:{tag}", index, tag }
            }
            {children}
        }
    }
}
#[component]
fn Tag(index: u32, tag: String) -> Element {
    let TagsContext { zag, .. } = TagsContext::expect();
    let props = Props::new().set("value", &*tag).set("index", index);
    let item = use_part(zag, "item", props.clone());
    let preview = use_part(zag, "itemPreview", props.clone());
    let text = use_part(zag, "itemText", props.clone());
    let delete = use_part(zag, "itemDelete", props.clone());
    let input = use_part(zag, "itemInput", props);
    rsx! {
        span { onmounted: item, class: tags_input::ITEM,
            span { onmounted: preview, class: "inline-flex items-center gap-1",
                span { onmounted: text, {tag} }
                button { r#type: "button", onmounted: delete, class: tags_input::ITEM_DELETE, "×" }
            }
            input { onmounted: input, hidden: true, class: tags_input::ITEM_INPUT }
        }
    }
}
/// Without a TagsInputLabel, give it an `aria_label`.
#[component]
pub fn TagsInputInput(
    #[props(default, into)] placeholder: String, #[props(into)] aria_label: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(TagsContext::expect().zag, "input", Props::new());
    rsx! { input { onmounted, placeholder, aria_label, class: merge(tags_input::INPUT, &class), ..attributes } }
}
#[component]
pub fn TagsInputError(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { p { role: "alert", class: merge(tags_input::ERROR, &class), ..attributes, {children} } }
}
