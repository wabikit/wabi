use dioxus::prelude::*;

pub use crate::recipes::drawer::ContentSide as DrawerSide;
use crate::{
    ButtonAppearance, ButtonSize, Model,
    class::merge,
    components::button::{button_class, trigger_class},
    kinds,
    model::use_model,
    part::{context, parts},
    recipes::{alert_dialog, dialog, drawer},
    zag::{Props, use_part, use_zag},
};

context!(DialogContext, "Dialog, AlertDialog, Drawer or Command");

/// Shared by Dialog, AlertDialog and Drawer.
fn use_root(alert: bool, open: Model<bool>, modal: bool, portal: bool, id: Option<String>) {
    let open = use_model(open);
    let props = Props::new().set("id", id).set("open", open.get()).set("modal", modal).set("portal", portal).set("alert", alert);
    let zag = use_zag(kinds::dialog, None, props, move |_, value| open.set(value.is_truthy()));
    use_context_provider(|| DialogContext { zag });
}

/// The floating part. It renders in place, hidden, and moves to the end of the app
/// once the page runs; the outer element stays to mark its place.
fn use_content(
    role: &'static str, backdrop: &'static str, positioner: Option<&'static str>, class: String, attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let DialogContext { zag } = DialogContext::expect();
    let content = use_part(zag, "content", Props::new().set("role", role));
    let on_portal = use_part(zag, "portal", Props::new());
    let on_backdrop = use_part(zag, "backdrop", Props::new());
    let on_positioner = use_part(zag, "positioner", Props::new());
    let content = rsx! {
        div { onmounted: content, role, "data-state": "closed", inert: true, hidden: true, class, ..attributes, {children} }
    };
    // Written out twice: the children of the portal must not change after they move.
    match positioner {
        Some(positioner) => rsx! {
            div { style: "display:contents", onmounted: on_portal,
                div { onmounted: on_backdrop, "data-state": "closed", hidden: true, class: backdrop }
                div { onmounted: on_positioner, hidden: true, class: positioner, {content} }
            }
        },
        None => rsx! {
            div { style: "display:contents", onmounted: on_portal,
                div { onmounted: on_backdrop, "data-state": "closed", hidden: true, class: backdrop }
                {content}
            }
        },
    }
}

macro_rules! root_component {
    ($(#[$doc:meta])* $name:ident, $alert:literal) => {
        $(#[$doc])*
        #[component]
        pub fn $name(
            /// Bind it to open or close from your code.
            #[props(default, into)] open: Model<bool>,
            /// Blocks the page behind it.
            #[props(default = true)] modal: bool,
            /// Moves the content to the end of the app.
            #[props(default = true)] portal: bool,
            #[props(into)] id: Option<String>,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            use_root($alert, open, modal, portal, id.clone());
            rsx! { div { id, ..attributes, {children} } }
        }
    };
}
macro_rules! button_component {
    ($(#[$doc:meta])* $name:ident, $part:literal, $appearance:ident: $type:ty = $default:expr, $size:ty, $class:ident) => {
        $(#[$doc])*
        #[component]
        pub fn $name(
            #[props(default = $default)] $appearance: $type,
            #[props(default)] size: $size,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            /// Runs first: `prevent_default()` skips the built-in behavior.
            #[props(default)] onclick: EventHandler<MouseEvent>,
            #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let onmounted = use_part(DialogContext::expect().zag, $part, Props::new());
            rsx! {
                button { r#type: "button", onmounted, onclick, class: merge(&$class($appearance, size), &class), ..attributes, {children} }
            }
        }
    };
}
macro_rules! trigger_component {
    ($name:ident) => {
        button_component!(
            /// Unstyled until it has an `appearance` or a `size`; then it looks like a Button.
            $name, "trigger", appearance: Option<ButtonAppearance> = None, Option<ButtonSize>, trigger_class
        );
    };
}
macro_rules! close_component {
    ($name:ident) => {
        button_component!(
            /// Closes on click, unless an `onclick` of yours calls `prevent_default()`.
            $name, "close", appearance: ButtonAppearance = ButtonAppearance::Outline, ButtonSize, button_class
        );
    };
}
macro_rules! action_component {
    ($name:ident) => {
        /// Does not close: save first, then set `open` to false.
        #[component]
        pub fn $name(
            #[props(default)] appearance: ButtonAppearance, #[props(default)] size: ButtonSize,
            /// Your classes win over the built-in ones.
            #[props(default, into)]
            class: String,
            #[props(default)] onclick: EventHandler<MouseEvent>,
            #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>, children: Element,
        ) -> Element {
            rsx! { button { r#type: "button", onclick, class: merge(&button_class(appearance, size), &class), ..attributes, {children} } }
        }
    };
}

root_component!(Dialog, false);
trigger_component!(DialogTrigger);
#[component]
pub fn DialogContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    use_content("dialog", dialog::BACKDROP, Some(dialog::POSITIONER), merge(dialog::CONTENT, &class), attributes, children)
}
parts! {
    DialogHeader = div dialog::HEADER;
    DialogFooter = div dialog::FOOTER;
    DialogTitle = h2 dialog::TITLE, DialogContext "title";
    DialogDescription = p dialog::DESCRIPTION, DialogContext "description";
}
close_component!(DialogCancel);
action_component!(DialogAction);

root_component!(
    /// Needs an answer: a click outside does not close it and Cancel gets the focus.
    AlertDialog,
    true
);
trigger_component!(AlertDialogTrigger);
#[component]
pub fn AlertDialogContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let class = merge(alert_dialog::CONTENT, &class);
    use_content("alertdialog", alert_dialog::BACKDROP, Some(alert_dialog::POSITIONER), class, attributes, children)
}
parts! {
    AlertDialogHeader = div alert_dialog::HEADER;
    AlertDialogFooter = div alert_dialog::FOOTER;
    AlertDialogTitle = h2 alert_dialog::TITLE, DialogContext "title";
    AlertDialogDescription = p alert_dialog::DESCRIPTION, DialogContext "description";
}
close_component!(AlertDialogCancel);
action_component!(AlertDialogAction);

root_component!(Drawer, false);
root_component!(
    /// A command palette. Holds a CommandTrigger and a CommandDialog.
    Command,
    false
);
trigger_component!(DrawerTrigger);
#[component]
pub fn DrawerContent(
    #[props(default = DrawerSide::Right)] side: DrawerSide,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    // Closed it sits just off screen, where its shadow would still show.
    let recipe = format!("{} {} data-[state=closed]:shadow-none", drawer::CONTENT_BASE, side.class());
    use_content("dialog", drawer::BACKDROP, None, merge(&recipe, &class), attributes, children)
}
parts! {
    DrawerHeader = div drawer::HEADER;
    DrawerFooter = div drawer::FOOTER;
    DrawerTitle = h2 drawer::TITLE, DialogContext "title";
    DrawerDescription = p drawer::DESCRIPTION, DialogContext "description";
}
close_component!(DrawerClose);
