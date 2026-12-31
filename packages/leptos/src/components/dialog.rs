use leptos::{context::Provider, prelude::*};

pub use crate::recipes::drawer::ContentSide as DrawerSide;
use crate::{
    ButtonAppearance, ButtonSize, Model,
    class::merge,
    components::button::{button_class, trigger_class},
    floating::Floating,
    kinds,
    part::{expect, parts},
    recipes::{alert_dialog, dialog, drawer},
    zag::{Props, Zag, attach, optional},
};

#[derive(Clone, Copy)]
pub(super) struct DialogContext {
    pub zag: Zag,
}

impl DialogContext {
    pub fn expect() -> Self {
        expect("Dialog, AlertDialog, Drawer or Command")
    }
}

/// Shared by Dialog, AlertDialog and Drawer.
fn root(
    alert: bool, open: Model<bool>, modal: bool, portal: bool, id: MaybeProp<String>, class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let zag = Zag::new(
        kinds::dialog,
        None,
        move || Props::new().set("id", optional(id)).set("open", open.get()).set("modal", modal).set("portal", portal).set("alert", alert),
        move |_, value| open.set(value.is_truthy()),
    );
    view! {
        <Provider value=DialogContext { zag }>
            <div id=move || id.get() class=move || class.get()>{children()}</div>
        </Provider>
    }
}

/// The floating part. It renders in place, hidden, and moves under `<body>` once
/// the page runs; the wrapper stays behind to mark its place.
fn content(
    role: &'static str, backdrop: &'static str, positioner: Option<&'static str>, recipe: String, class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let DialogContext { zag } = DialogContext::expect();
    let content = view! {
        <div
            use:attach=zag.part_with("content", move || Props::new().set("role", role))
            role=role
            data-state="closed"
            inert
            hidden
            class=move || merge(&recipe, class)
        >
            {children()}
        </div>
    };
    Floating::new(content, move |content| {
        view! {
            <div style="display:contents" use:attach=zag.part("portal")>
                <div use:attach=zag.part("backdrop") data-state="closed" hidden class=backdrop></div>
                {match positioner {
                    Some(class) => view! { <div use:attach=zag.part("positioner") hidden class=class>{content}</div> }.into_any(),
                    None => content,
                }}
            </div>
        }
        .into_any()
    })
}

fn trigger(appearance: Option<ButtonAppearance>, size: Option<ButtonSize>, class: MaybeProp<String>, children: Children) -> impl IntoView {
    let DialogContext { zag } = DialogContext::expect();
    let recipe = trigger_class(appearance, size);
    view! { <button type="button" use:attach=zag.part("trigger") class=move || merge(&recipe, class)>{children()}</button> }
}

fn close(appearance: ButtonAppearance, size: ButtonSize, class: MaybeProp<String>, children: Children) -> impl IntoView {
    let DialogContext { zag } = DialogContext::expect();
    let recipe = button_class(appearance, size);
    view! { <button type="button" use:attach=zag.part("close") class=move || merge(&recipe, class)>{children()}</button> }
}

macro_rules! root_component {
    ($(#[$doc:meta])* $name:ident, $alert:literal) => {
        $(#[$doc])*
        #[component]
        pub fn $name(
            /// Bind it to open or close from your code.
            #[prop(optional, into)] open: Model<bool>,
            /// Blocks the page behind it.
            #[prop(default = true)] modal: bool,
            /// Moves the content under `<body>`.
            #[prop(default = true)] portal: bool,
            #[prop(optional, into)] id: MaybeProp<String>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            root($alert, open, modal, portal, id, class, children)
        }
    };
}
macro_rules! trigger_component {
    ($name:ident) => {
        /// Unstyled until it has an `appearance` or a `size`; then it looks like a Button.
        #[component]
        pub fn $name(
            #[prop(optional)] appearance: Option<ButtonAppearance>, #[prop(optional)] size: Option<ButtonSize>,
            #[prop(optional, into)] class: MaybeProp<String>, children: Children,
        ) -> impl IntoView {
            trigger(appearance, size, class, children)
        }
    };
}
macro_rules! close_component {
    ($name:ident) => {
        /// Closes on click, unless an `on:click` of yours calls `prevent_default()`.
        #[component]
        pub fn $name(
            #[prop(default = ButtonAppearance::Outline)] appearance: ButtonAppearance, #[prop(optional)] size: ButtonSize,
            #[prop(optional, into)] class: MaybeProp<String>, children: Children,
        ) -> impl IntoView {
            close(appearance, size, class, children)
        }
    };
}
macro_rules! action_component {
    ($name:ident) => {
        /// Does not close: save first, then set `open` to false.
        #[component]
        pub fn $name(
            #[prop(optional)] appearance: ButtonAppearance, #[prop(optional)] size: ButtonSize,
            #[prop(optional, into)] class: MaybeProp<String>, children: Children,
        ) -> impl IntoView {
            let recipe = button_class(appearance, size);
            view! { <button type="button" class=move || merge(&recipe, class)>{children()}</button> }
        }
    };
}

root_component!(Dialog, false);
trigger_component!(DialogTrigger);
#[component]
pub fn DialogContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    content("dialog", dialog::BACKDROP, Some(dialog::POSITIONER), dialog::CONTENT.into(), class, children)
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
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    content("alertdialog", alert_dialog::BACKDROP, Some(alert_dialog::POSITIONER), alert_dialog::CONTENT.into(), class, children)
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
    #[prop(default = DrawerSide::Right)] side: DrawerSide,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    // Closed it sits just off screen, where its shadow would still show.
    let recipe = format!("{} {} data-[state=closed]:shadow-none", drawer::CONTENT_BASE, side.class());
    content("dialog", drawer::BACKDROP, None, recipe, class, children)
}
parts! {
    DrawerHeader = div drawer::HEADER;
    DrawerFooter = div drawer::FOOTER;
    DrawerTitle = h2 drawer::TITLE, DialogContext "title";
    DrawerDescription = p drawer::DESCRIPTION, DialogContext "description";
}
close_component!(DrawerClose);
