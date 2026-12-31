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
    (@element $tag:ident $recipe:expr, $class:ident, $children:ident) => {
        leptos::html::$tag().class(move || $crate::class::merge($recipe, $class)).child($children())
    };
    (@element $tag:ident $recipe:expr, $class:ident, $children:ident, $context:ident $part:literal) => {
        leptos::html::$tag()
            .class(move || $crate::class::merge($recipe, $class))
            .directive($crate::zag::attach, $context::expect().zag.part($part))
            .child($children())
    };
}
pub(crate) use parts;

/// Reads the context of a root component, or says which one is missing.
pub(crate) fn expect<T: Clone + 'static>(root: &str) -> T {
    leptos::prelude::use_context().unwrap_or_else(|| panic!("[wabi] This part must be used inside {root}"))
}
