use std::{cell::RefCell, collections::HashMap, rc::Rc};

use dioxus::{core::use_drop, prelude::*};

use crate::zag::{Props, Zag, use_part};

/// Defines components that are one element with the classes of a recipe and,
/// inside a root, the behavior of one of its parts.
macro_rules! parts {
    ($($(#[$doc:meta])* $name:ident = $tag:ident $class:expr $(, $context:ident $part:literal)?;)+) => { $(
        parts!(@component $tag [$(#[$doc])*] $name $class $(, $context $part)?);
    )+ };
    (@component button [$($doc:tt)*] $name:ident $class:expr $(, $context:ident $part:literal)?) => {
        $($doc)*
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            /// Runs first: `prevent_default()` skips the built-in behavior.
            #[props(default)] onclick: EventHandler<MouseEvent>,
            #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let class = $crate::class::merge($class, &class);
            $(let onmounted = $crate::zag::use_part($context::expect().zag, $part, $crate::zag::Props::new());)?
            // Without a type, a click inside a form would submit.
            rsx! {
                button { r#type: "button", $(onmounted: parts!(@keep $part onmounted),)? onclick, class, ..attributes, {children} }
            }
        }
    };
    (@component $tag:ident [$($doc:tt)*] $name:ident $class:expr $(, $context:ident $part:literal)?) => {
        $($doc)*
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes, extends = $tag)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let class = $crate::class::merge($class, &class);
            $(let onmounted = $crate::zag::use_part($context::expect().zag, $part, $crate::zag::Props::new());)?
            rsx! { $tag { $(onmounted: parts!(@keep $part onmounted),)? class, ..attributes, {children} } }
        }
    };
    (@keep $part:literal $value:ident) => { $value };
}
pub(crate) use parts;

/// Reads the context of a root component, or says which one is missing.
pub(crate) fn expect<T: Clone + 'static>(root: &str) -> T {
    use_hook(|| try_consume_context().unwrap_or_else(|| panic!("[wabi] This part must be used inside {root}")))
}

/// The context of a root whose parts only need its machine.
macro_rules! context {
    ($name:ident, $root:literal) => {
        #[derive(Clone, Copy)]
        pub(super) struct $name {
            pub(super) zag: $crate::zag::Zag,
        }
        impl $name {
            pub(super) fn expect() -> Self {
                $crate::part::expect($root)
            }
        }
    };
}
pub(crate) use context;

/// An enum of options, with the names that JavaScript and CSS use.
macro_rules! options {
    ($($(#[$doc:meta])* $name:ident { $first:ident = $first_text:literal $(, $option:ident = $text:literal)* })+) => { $(
        $(#[$doc])*
        #[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
        pub enum $name {
            #[default]
            $first,
            $($option),*
        }
        impl $name {
            pub const fn as_str(self) -> &'static str {
                match self {
                    Self::$first => $first_text,
                    $(Self::$option => $text),*
                }
            }
        }
    )+ };
}
pub(crate) use options;

/// The value of the first render. From then on the machine owns the attributes that
/// depend on it, and Dioxus writing them again would get in its way.
pub(crate) fn use_first<T: Clone + 'static>(value: T) -> T {
    use_hook(|| value)
}
/// `data-state` and `inert` of content that opens and closes.
pub(crate) fn use_visibility(open: bool) -> (&'static str, bool) {
    use_first(if open { ("open", false) } else { ("closed", true) })
}

/// Content that floats next to its trigger. It renders in place, hidden, and moves to
/// the end of the app once the page runs; the outer element stays to mark its place.
pub(crate) fn use_anchored(zag: Zag, class: &'static str, content: Element) -> Element {
    let portal = use_part(zag, "portal", Props::new());
    let positioner = use_part(zag, "positioner", Props::new());
    rsx! {
        div { style: "display:contents", onmounted: portal,
            div { onmounted: positioner, hidden: true, class, {content} }
        }
    }
}

/// Submits a value that no native control holds. Nothing without a name.
pub(crate) fn hidden_field(name: Option<String>, value: String, disabled: bool) -> Element {
    hidden_fields(name.into_iter().map(|name| (name, value.clone())).collect(), disabled)
}
/// The same for a list of names and values.
pub(crate) fn hidden_fields(fields: Vec<(String, String)>, disabled: bool) -> Element {
    rsx! {
        for (name, value) in fields {
            input { r#type: "hidden", name, value, disabled }
        }
    }
}

/// What to run when the item with a value is chosen.
#[derive(Clone, Copy)]
pub(crate) struct Handlers(CopyValue<HashMap<String, EventHandler<()>>>);

impl Handlers {
    pub fn new() -> Self {
        Self(CopyValue::new(HashMap::new()))
    }
    pub fn run(&self, value: &str) {
        let handler = self.0.try_peek().ok().and_then(|handlers| handlers.get(value).copied());
        if let Some(handler) = handler {
            handler.call(());
        }
    }
    /// For the item: runs `run` while it is on the page.
    pub fn use_item(mut self, value: &str, run: EventHandler<()>) {
        let known = use_hook(|| Rc::new(RefCell::new(String::new())));
        // Another item may have taken the value in the meantime.
        let mut forget = move |value: &str| {
            if let Ok(mut handlers) = self.0.try_write()
                && handlers.get(value) == Some(&run)
            {
                handlers.remove(value);
            }
        };
        if *known.borrow() != value {
            forget(&known.replace(value.to_string()));
        }
        self.0.write().insert(value.to_string(), run);
        use_drop(move || forget(&known.borrow()));
    }
}
