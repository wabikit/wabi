use leptos::{either::Either, prelude::*};

use crate::{
    Model,
    class::merge,
    icon::{CHECK, Icon},
    kinds,
    recipes::{checkbox, switch},
    zag::{Props, Zag, attach, optional},
};

/// A box and its label in one `<label>`.
///
/// Name it with its children, a `Label` whose `for` matches `id`, or `aria_label`.
#[component]
pub fn Checkbox(
    #[prop(optional, into)] checked: Model<bool>,
    /// Neither on nor off, until the next click.
    #[prop(optional, into)]
    indeterminate: Model<bool>,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(default = "1".into(), into)] value: Signal<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] required: Signal<bool>, /// The id of the input.
    #[prop(optional, into)]
    id: MaybeProp<String>,
    #[prop(optional, into)] aria_label: MaybeProp<String>,
    /// Your classes win over the built-in ones. They go on the box.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let has_label = children.is_some();
    let zag = Zag::new(
        kinds::checkbox,
        None,
        move || {
            Props::new()
                .set("id", optional(id))
                .set("name", optional(name))
                .set("value", value.get())
                .set("disabled", disabled.get())
                .set("required", required.get())
                .set("checked", checked.get())
                .set("indeterminate", indeterminate.get())
        },
        // true, false or "indeterminate"
        move |_, value| {
            indeterminate.set(value.is_string());
            checked.set(value == true);
        },
    );
    let input = move || Props::new().set("ariaLabel", optional(aria_label)).set("hasLabel", has_label);
    view! {
        <label use:attach=zag.part("root") class=checkbox::WRAPPER>
            <input
                type="checkbox"
                use:attach=zag.part_with("hiddenInput", input)
                name=move || name.get()
                checked=checked.get_untracked()
                style=HIDDEN
            />
            <span
                use:attach=zag.part("control")
                data-state=if checked.get_untracked() { "checked" } else { "unchecked" }
                class=move || merge(checkbox::ROOT, class)
            >
                <span use:attach=zag.part("indicator") hidden=!checked.get_untracked()>
                    {move || {
                        if indeterminate.get() {
                            Either::Left(view! { <span class="block h-0.5 w-2 bg-current"></span> })
                        } else {
                            Either::Right(view! { <Icon path=CHECK class="h-3 w-3" /> })
                        }
                    }}
                </span>
            </span>
            {children.map(|children| view! { <span use:attach=zag.part("label") class=checkbox::LABEL>{children()}</span> })}
        </label>
    }
}

/// An on/off control. Name it like Checkbox.
#[component]
pub fn Switch(
    #[prop(optional, into)] checked: Model<bool>, /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] required: Signal<bool>,
    /// The id of the input.
    #[prop(optional, into)]
    id: MaybeProp<String>, #[prop(optional, into)] aria_label: MaybeProp<String>,
    /// Your classes win over the built-in ones. They go on the track.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let has_label = children.is_some();
    let state = if checked.get_untracked() { "checked" } else { "unchecked" };
    let zag = Zag::new(
        kinds::switch_,
        None,
        move || {
            Props::new()
                .set("id", optional(id))
                .set("name", optional(name))
                .set("disabled", disabled.get())
                .set("required", required.get())
                .set("checked", checked.get())
        },
        move |_, value| checked.set(value.is_truthy()),
    );
    let input = move || Props::new().set("ariaLabel", optional(aria_label)).set("hasLabel", has_label);
    view! {
        <label use:attach=zag.part("root") class=switch::WRAPPER>
            <input
                type="checkbox"
                role="switch"
                use:attach=zag.part_with("hiddenInput", input)
                name=move || name.get()
                checked=checked.get_untracked()
                style=HIDDEN
            />
            <span use:attach=zag.part("control") data-state=state class=move || merge(switch::ROOT, class)>
                <span use:attach=zag.part("thumb") data-state=state class=switch::THUMB></span>
            </span>
            {children.map(|children| view! { <span use:attach=zag.part("label") class=switch::LABEL>{children()}</span> })}
        </label>
    }
}

/// What Zag puts on hidden inputs, so they are hidden before the page runs too.
pub(crate) const HIDDEN: &str = "border:0;clip:rect(0 0 0 0);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;width:1px;white-space:nowrap;word-wrap:normal";
