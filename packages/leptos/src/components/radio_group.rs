use leptos::{context::Provider, prelude::*};

use super::checkbox::HIDDEN;
use crate::{
    Model,
    class::merge,
    kinds,
    part::{expect, hidden_field, parts},
    recipes::{radio_group, rating_group},
    zag::{Props, Zag, attach, optional},
};

#[derive(Clone, Copy)]
struct RadioContext {
    zag: Zag,
    value: Model<String>,
    name: MaybeProp<String>,
}

/// An empty `value` means nothing is chosen. Give it an `attr:aria-label`.
#[component]
pub fn RadioGroup(
    #[prop(optional, into)] value: Model<String>, /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props =
        move || Props::new().set("id", optional(id)).set("name", optional(name)).set("value", value.get()).set("disabled", disabled.get());
    let zag = Zag::new(kinds::radio_group, None, props, move |_, chosen| value.set(chosen.as_string().unwrap_or_default()));
    view! {
        <Provider value=RadioContext { zag, value, name }>
            <div role="radiogroup" use:attach=zag.part("root") class=move || merge(radio_group::ROOT, class)>{children()}</div>
        </Provider>
    }
}
#[component]
pub fn RadioGroupItem(
    #[prop(into)] value: String, #[prop(optional, into)] disabled: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let RadioContext { zag, value: chosen, name } = expect("RadioGroup");
    let checked = chosen.get_untracked() == value;
    let state = if checked { "checked" } else { "unchecked" };
    let own = value.clone();
    let part = move |name| {
        let own = own.clone();
        zag.part_with(name, move || Props::new().set("value", &*own).set("disabled", disabled.get()))
    };
    view! {
        <label use:attach=part("item") class=move || merge(radio_group::ITEM, class)>
            <input type="radio" use:attach=part("hiddenInput") name=move || name.get() value=value checked=checked style=HIDDEN />
            <span use:attach=part("control") data-state=state class=radio_group::CONTROL>
                <span use:attach=part("indicator") data-state=state class=radio_group::INDICATOR></span>
            </span>
            <span use:attach=part("text")>{children()}</span>
        </label>
    }
}

#[derive(Clone, Copy)]
struct RatingContext {
    zag: Zag,
    count: u32,
}
impl RatingContext {
    fn expect() -> Self {
        expect("RatingGroup")
    }
}

/// Shows `count` stars unless it has children.
#[component]
pub fn RatingGroup(
    #[prop(optional, into)] value: Model<f64>, #[prop(default = 5)] count: u32, #[prop(optional)] allow_half: bool,
    #[prop(optional, into)] read_only: Signal<bool>, /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", value.get())
            .set("count", count)
            .set("allowHalf", allow_half)
            .set("readOnly", read_only.get())
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::rating_group, None, props, move |_, stars| value.set(stars.as_f64().unwrap_or_default()));
    let text = move || if value.get() > 0.0 { value.get().to_string() } else { String::new() };
    view! {
        <Provider value=RatingContext { zag, count }>
            <div use:attach=zag.part("root") class=move || merge(rating_group::ROOT, class)>
                {match children {
                    Some(children) => children(),
                    None => view! { <RatingGroupControl /> }.into_any(),
                }} {hidden_field(name, text, disabled)}
            </div>
        </Provider>
    }
}
parts! {
    RatingGroupLabel = label rating_group::LABEL, RatingContext "label";
}
/// The stars. Without a RatingGroupLabel, give it an `attr:aria-label`.
#[component]
pub fn RatingGroupControl(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let RatingContext { zag, count } = RatingContext::expect();
    view! {
        <div use:attach=zag.part("control") class=move || merge(rating_group::CONTROL, class)>
            {match children {
                Some(children) => children(),
                None => (1..=count).map(|index| view! { <RatingGroupItem index /> }).collect_view().into_any(),
            }}
        </div>
    }
}

const STAR: &str = "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

#[component]
pub fn RatingGroupItem(
    /// Its star, from one.
    index: u32,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let RatingContext { zag, .. } = RatingContext::expect();
    let props = move || Props::new().set("index", index);
    view! {
        <span use:attach=zag.part_with("item", props) class=move || merge(rating_group::ITEM, class)>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="absolute inset-0 h-full w-full"
            >
                <path d=STAR></path>
            </svg>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="absolute inset-0 h-full w-full text-yellow-400 opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]"
            >
                <path d=STAR></path>
            </svg>
        </span>
    }
}
