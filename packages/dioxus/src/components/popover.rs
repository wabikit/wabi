use dioxus::prelude::*;

use crate::{
    ButtonAppearance, ButtonSize, Model,
    class::merge,
    components::button::{button_class, trigger_class},
    kinds,
    model::use_model,
    part::{context, use_anchored},
    recipes::{hover_card, popover, tooltip},
    zag::{Props, use_part, use_zag},
};

/// A root, and its content next to the trigger.
macro_rules! anchored_overlay {
    (
        $kind:ident, $context:ident, $root_name:literal, $recipe:ident, $(#[$doc:meta])* $root:ident, $content:ident,
        { $($(#[$prop_doc:meta])* $prop:ident: $type:ty = $default:expr => $key:literal),* $(,)? }
    ) => {
        context!($context, $root_name);

        $(#[$doc])*
        #[component]
        pub fn $root(
            /// Bind it to open or close from your code.
            #[props(default, into)] open: Model<bool>,
            $($(#[$prop_doc])* #[props(default = $default)] $prop: $type,)*
            /// Moves the content to the end of the app.
            #[props(default = true)] portal: bool,
            #[props(into)] id: Option<String>,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let open = use_model(open);
            let props = Props::new().set("id", id).set("open", open.get()).set("portal", portal)$(.set($key, $prop))*;
            let zag = use_zag(kinds::$kind, None, props, move |_, value| open.set(value.is_truthy()));
            use_context_provider(|| $context { zag });
            rsx! { div { class: merge("inline-block", &class), ..attributes, {children} } }
        }

        #[component]
        pub fn $content(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let $context { zag } = $context::expect();
            let onmounted = use_part(zag, "content", Props::new());
            let content = rsx! {
                div {
                    onmounted,
                    "data-state": "closed",
                    inert: true,
                    hidden: true,
                    class: merge($recipe::CONTENT, &class),
                    ..attributes,
                    {children}
                }
            };
            use_anchored(zag, $recipe::POSITIONER, content)
        }
    };
}

macro_rules! trigger {
    ($name:ident, $context:ident, $recipe:expr) => {
        /// Unstyled until it has an `appearance` or a `size`; then it looks like a Button.
        #[component]
        pub fn $name(
            #[props(default)] appearance: Option<ButtonAppearance>, #[props(default)] size: Option<ButtonSize>,
            /// Your classes win over the built-in ones.
            #[props(default, into)]
            class: String,
            /// Runs first: `prevent_default()` skips the built-in behavior.
            #[props(default)]
            onclick: EventHandler<MouseEvent>,
            #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>, children: Element,
        ) -> Element {
            let onmounted = use_part($context::expect().zag, "trigger", Props::new());
            let recipe = format!("{}{}", $recipe, trigger_class(appearance, size));
            rsx! { button { r#type: "button", onmounted, onclick, class: merge(&recipe, &class), ..attributes, {children} } }
        }
    };
}

anchored_overlay!(
    popover, PopoverContext, "Popover", popover,
    /// Name its content with an `aria_label`.
    Popover, PopoverContent,
    {
        /// Blocks the page behind it.
        modal: bool = false => "modal",
    }
);
trigger!(PopoverTrigger, PopoverContext, "");

/// Closes on click, unless an `onclick` of yours calls `prevent_default()`.
#[component]
pub fn PopoverClose(
    #[props(default = ButtonAppearance::Outline)] appearance: ButtonAppearance, #[props(default)] size: ButtonSize,
    /// For a button with only an icon.
    #[props(into)]
    aria_label: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let onmounted = use_part(PopoverContext::expect().zag, "close", Props::new().set("ariaLabel", aria_label));
    let class = merge(&button_class(appearance, size), &class);
    rsx! { button { r#type: "button", onmounted, onclick, class, ..attributes, {children} } }
}

anchored_overlay!(
    tooltip, TooltipContext, "Tooltip", tooltip,
    /// Describes its trigger on hover and focus.
    Tooltip, TooltipContent,
    {
        /// Milliseconds.
        open_delay: u32 = 700 => "openDelay",
        /// Milliseconds.
        close_delay: u32 = 300 => "closeDelay",
        disabled: bool = false => "disabled",
    }
);
trigger!(TooltipTrigger, TooltipContext, "");

anchored_overlay!(
    hover_card, HoverCardContext, "HoverCard", hover_card,
    /// More about its trigger, on hover.
    HoverCard, HoverCardContent,
    {
        /// Milliseconds.
        open_delay: u32 = 700 => "openDelay",
        /// Milliseconds.
        close_delay: u32 = 300 => "closeDelay",
    }
);
trigger!(HoverCardTrigger, HoverCardContext, format!("{} ", hover_card::TRIGGER));
