use std::collections::HashMap;

use leptos::{context::Provider, prelude::*};

use super::dialog::DialogContext;
use crate::{
    class::merge,
    floating::Floating,
    kinds,
    part::{expect, parts},
    recipes::command,
    zag::{Props, Zag, attach, optional},
};

#[derive(Clone, Copy)]
struct CommandContext {
    zag: Zag,
    handlers: StoredValue<HashMap<String, Callback<()>>>,
}
impl CommandContext {
    fn expect() -> Self {
        expect("CommandDialog")
    }
}

parts! {
    CommandTrigger = button command::TRIGGER, DialogContext "trigger";
    /// Holds the groups and items.
    CommandList = div command::LIST, CommandContext "list";
}

/// The palette: a dialog with a list that typing filters. Goes inside a Command.
#[component]
pub fn CommandDialog(
    #[prop(default = "Command palette".into(), into)] label: String,
    /// Receives the value of the chosen item.
    #[prop(optional, into)]
    on_select: Option<Callback<String>>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let dialog = DialogContext::expect().zag;
    let handlers = StoredValue::new(HashMap::<String, Callback<()>>::new());
    let zag = Zag::new(kinds::command, Some(dialog), Props::new, move |_, value| {
        let value = value.as_string().unwrap_or_default();
        if let Some(run) = handlers.try_with_value(|handlers| handlers.get(&value).copied()).flatten() {
            run.run(());
        }
        if let Some(on_select) = on_select {
            on_select.run(value);
        }
    });
    let name = label.clone();
    let content = view! {
        <Provider value=CommandContext { zag, handlers }>
            <div
                use:attach=dialog.part_with("content", || Props::new().set("role", "dialog"))
                role="dialog"
                aria-label=name
                data-state="closed"
                inert
                hidden
                class=move || merge(command::DIALOG, class)
            >
                <div use:attach=zag.part("root")>
                    <label use:attach=zag.part("label") class="sr-only">
                        {label}
                    </label>
                    {children()}
                </div>
            </div>
        </Provider>
    };
    Floating::new(content, move |content| {
        view! {
            <div style="display:contents" use:attach=dialog.part("portal")>
                <div use:attach=dialog.part("backdrop") data-state="closed" hidden class=command::BACKDROP></div>
                <div use:attach=dialog.part("positioner") hidden class=command::POSITIONER>
                    {content}
                </div>
            </div>
        }
        .into_any()
    })
}
#[component]
pub fn CommandInput(
    #[prop(default = "Type a command or search...".into(), into)] placeholder: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let CommandContext { zag, .. } = CommandContext::expect();
    view! { <input use:attach=zag.part("input") placeholder=placeholder class=move || merge(command::INPUT, class) /> }
}
/// Hidden while none of its items match.
#[component]
pub fn CommandGroup(
    #[prop(optional, into)] heading: Option<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let recipe = format!("{} [&:not(:has([role=option]:not([hidden])))]:hidden", command::GROUP);
    let name = heading.clone();
    view! {
        <div role="group" aria-label=name class=move || merge(&recipe, class)>
            {heading.map(|heading| view! { <div aria-hidden="true" class=command::HEADING>{heading}</div> })}
            <div role="presentation">{children()}</div>
        </div>
    }
}
/// Typing searches its text, or `label` when given.
#[component]
pub fn CommandItem(
    #[prop(into)] value: String, #[prop(optional, into)] label: MaybeProp<String>,
    /// A key to show next to it.
    #[prop(optional, into)]
    shortcut: Option<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] on_select: Option<Callback<()>>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let CommandContext { zag, handlers } = CommandContext::expect();
    if let Some(on_select) = on_select {
        let key = value.clone();
        handlers.update_value(|handlers| _ = handlers.insert(key.clone(), on_select));
        on_cleanup(move || _ = handlers.try_update_value(|handlers| handlers.remove(&key)));
    }
    let props = move || Props::new().set("value", &*value).set("label", optional(label)).set("disabled", disabled.get());
    view! {
        <div role="option" use:attach=zag.part_with("item", props) class=move || merge(command::ITEM, class)>
            <span data-label class="flex items-center gap-2">
                {children()}
            </span>
            {shortcut.map(|shortcut| view! { <span class=command::SHORTCUT>{shortcut}</span> })}
        </div>
    }
}
/// Shown when nothing matches. Place it outside CommandList.
#[component]
pub fn CommandEmpty(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let CommandContext { zag, .. } = CommandContext::expect();
    view! {
        <div role="status">
            <div use:attach=zag.part("empty") hidden class=move || merge(command::EMPTY, class)>
                {children()}
            </div>
        </div>
    }
}
