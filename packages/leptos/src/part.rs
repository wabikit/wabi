use leptos::prelude::*;

/// Submits a value that no native control holds. Nothing without a name.
pub(crate) fn hidden_field(
    name: MaybeProp<String>, value: impl Fn() -> String + Send + Sync + Clone + 'static, disabled: Signal<bool>,
) -> impl IntoView {
    move || {
        let value = value.clone();
        name.get().map(|name| view! { <input type="hidden" name=name value=value disabled=disabled /> })
    }
}
/// The same for a list of names and values.
pub(crate) fn hidden_fields(fields: impl Fn() -> Vec<(String, String)> + Send + Sync + 'static, disabled: Signal<bool>) -> impl IntoView {
    move || {
        let input = |(name, value)| view! { <input type="hidden" name=name value=value disabled=disabled /> };
        fields().into_iter().map(input).collect_view()
    }
}

/// Defines components that are one element with the classes of a recipe and,
/// inside a root, the behavior of one of its parts.
macro_rules! parts {
    ($($(#[$doc:meta])* $name:ident = $tag:ident $class:expr $(, $context:ident $part:literal)?;)+) => { $(
        $(#[$doc])*
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            parts!(@element $tag $class, class, children $(, $context $part)?)
        }
    )+ };
    (@element button $recipe:expr, $class:ident, $children:ident $($part:tt)*) => {
        // Without it, a click inside a form would submit.
        parts!(@built leptos::html::button().r#type("button"), $recipe, $class, $children $($part)*)
    };
    (@element $tag:ident $recipe:expr, $class:ident, $children:ident $($part:tt)*) => {
        parts!(@built leptos::html::$tag(), $recipe, $class, $children $($part)*)
    };
    (@built $element:expr, $recipe:expr, $class:ident, $children:ident) => {
        $element.class(move || $crate::class::merge($recipe, $class)).child($children())
    };
    (@built $element:expr, $recipe:expr, $class:ident, $children:ident, $context:ident $part:literal) => {
        $element
            .class(move || $crate::class::merge($recipe, $class))
            .directive($crate::zag::attach, $context::expect().zag.part($part))
            .child($children())
    };
}
pub(crate) use parts;

/// Reads the context of a root component, or says which one is missing.
pub(crate) fn expect<T: Clone + 'static>(root: &str) -> T {
    use_context().unwrap_or_else(|| panic!("[wabi] This part must be used inside {root}"))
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
