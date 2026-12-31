use dioxus::prelude::*;

use crate::zag::{Props, Zag, use_part};

/// Defines components that are one element with the classes of a recipe and,
/// inside a root, the behavior of one of its parts.
macro_rules! parts {
    ($($(#[$doc:meta])* $name:ident = $tag:ident $class:expr $(, $context:ident $part:literal)?;)+) => { $(
        $(#[$doc])*
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let class = $crate::class::merge($class, &class);
            parts!(@element $tag class, attributes, children $(, $context $part)?)
        }
    )+ };
    (@element $tag:ident $class:ident, $attributes:ident, $children:ident) => {
        rsx! { $tag { class: $class, ..$attributes, {$children} } }
    };
    (@element $tag:ident $class:ident, $attributes:ident, $children:ident, $context:ident $part:literal) => {{
        let onmounted = $crate::zag::use_part($context::expect().zag, $part, $crate::zag::Props::new());
        rsx! { $tag { onmounted, class: $class, ..$attributes, {$children} } }
    }};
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
        struct $name {
            zag: $crate::zag::Zag,
        }
        impl $name {
            fn expect() -> Self {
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
