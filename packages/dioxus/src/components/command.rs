use dioxus::prelude::*;

use super::dialog::DialogContext;
use crate::{
    class::merge,
    kinds,
    part::{Handlers, expect, parts},
    recipes::command,
    zag::{Props, Zag, use_part, use_zag},
};

#[derive(Clone, Copy)]
struct CommandContext {
    zag: Zag,
    handlers: Handlers,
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
    #[props(default = "Command palette".to_string(), into)] label: String,
    /// Receives the value of the chosen item.
    #[props(default)]
    on_select: EventHandler<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let dialog = DialogContext::expect().zag;
    let handlers = use_hook(Handlers::new);
    let zag = use_zag(kinds::command, Some(dialog), Props::new(), move |_, value| {
        let value = value.as_string().unwrap_or_default();
        handlers.run(&value);
        on_select.call(value);
    });
    use_context_provider(|| CommandContext { zag, handlers });
    let aria_label = label.clone();
    let portal = use_part(dialog, "portal", Props::new());
    let backdrop = use_part(dialog, "backdrop", Props::new());
    let positioner = use_part(dialog, "positioner", Props::new());
    let content = use_part(dialog, "content", Props::new().set("role", "dialog"));
    let root = use_part(zag, "root", Props::new());
    let name = use_part(zag, "label", Props::new());
    rsx! {
        div { style: "display:contents", onmounted: portal,
            div { onmounted: backdrop, "data-state": "closed", hidden: true, class: command::BACKDROP }
            div { onmounted: positioner, hidden: true, class: command::POSITIONER,
                div {
                    onmounted: content,
                    role: "dialog",
                    aria_label,
                    "data-state": "closed",
                    inert: true,
                    hidden: true,
                    class: merge(command::DIALOG, &class),
                    ..attributes,
                    div { onmounted: root,
                        label { onmounted: name, class: "sr-only", {label} }
                        {children}
                    }
                }
            }
        }
    }
}
#[component]
pub fn CommandInput(
    #[props(default = "Type a command or search...".to_string(), into)] placeholder: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(CommandContext::expect().zag, "input", Props::new());
    rsx! { input { onmounted, placeholder, class: merge(command::INPUT, &class), ..attributes } }
}
/// Hidden while none of its items match.
#[component]
pub fn CommandGroup(
    #[props(into)] heading: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let aria_label = heading.clone();
    let recipe = format!("{} [&:not(:has([role=option]:not([hidden])))]:hidden", command::GROUP);
    rsx! {
        div { role: "group", aria_label, class: merge(&recipe, &class), ..attributes,
            if let Some(heading) = heading {
                div { "aria-hidden": "true", class: command::HEADING, {heading} }
            }
            div { role: "presentation", {children} }
        }
    }
}
/// Typing searches its text, or `label` when given.
#[component]
pub fn CommandItem(
    #[props(into)] value: String, #[props(into)] label: Option<String>,
    /// A key to show next to it.
    #[props(into)]
    shortcut: Option<String>, #[props(default)] disabled: bool,
    #[props(default)] on_select: EventHandler<()>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let CommandContext { zag, handlers } = CommandContext::expect();
    handlers.use_item(&value, on_select);
    let onmounted = use_part(zag, "item", Props::new().set("value", value).set("label", label).set("disabled", disabled));
    rsx! {
        div { role: "option", onmounted, class: merge(command::ITEM, &class), ..attributes,
            span { "data-label": "", class: "flex items-center gap-2", {children} }
            if let Some(shortcut) = shortcut {
                span { class: command::SHORTCUT, {shortcut} }
            }
        }
    }
}
/// Shown when nothing matches. Place it outside CommandList.
#[component]
pub fn CommandEmpty(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(CommandContext::expect().zag, "empty", Props::new());
    rsx! {
        div { role: "status",
            div { onmounted, hidden: true, class: merge(command::EMPTY, &class), ..attributes, {children} }
        }
    }
}
