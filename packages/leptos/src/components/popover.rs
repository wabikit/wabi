use leptos::{context::Provider, prelude::*};

use crate::{
    ButtonAppearance, ButtonSize, Model,
    class::merge,
    components::button::{button_class, trigger_class},
    floating::{Floating, anchored},
    kinds,
    part::context,
    recipes::{hover_card, popover, tooltip},
    zag::{Props, Zag, attach, optional},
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
            #[prop(optional, into)] open: Model<bool>,
            $($(#[$prop_doc])* #[prop(default = $default)] $prop: $type,)*
            /// Moves the content under `<body>`.
            #[prop(default = true)] portal: bool,
            #[prop(optional, into)] id: MaybeProp<String>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            let props = move || Props::new().set("id", optional(id)).set("open", open.get()).set("portal", portal)$(.set($key, $prop))*;
            let zag = Zag::new(kinds::$kind, None, props, move |_, value| open.set(value.is_truthy()));
            view! {
                <Provider value=$context { zag }>
                    <div class=move || merge("inline-block", class)>{children()}</div>
                </Provider>
            }
        }

        #[component]
        pub fn $content(
            /// Your classes win over the built-in ones.
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            let $context { zag } = $context::expect();
            let content = view! {
                <div use:attach=zag.part("content") data-state="closed" inert hidden class=move || merge($recipe::CONTENT, class)>
                    {children()}
                </div>
            };
            Floating::new(content, move |content| anchored(zag, $recipe::POSITIONER, content))
        }
    };
}

macro_rules! trigger {
    ($name:ident, $context:ident, $recipe:expr $(, $attr:ident = $value:literal)?) => {
        /// Unstyled until it has an `appearance` or a `size`; then it looks like a Button.
        #[component]
        pub fn $name(
            #[prop(optional)] appearance: Option<ButtonAppearance>,
            #[prop(optional)] size: Option<ButtonSize>,
            /// Your classes win over the built-in ones.
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            let $context { zag } = $context::expect();
            let recipe = format!("{}{}", $recipe, trigger_class(appearance, size));
            view! {
                <button type="button" $($attr=$value)? use:attach=zag.part("trigger") class=move || merge(&recipe, class)>
                    {children()}
                </button>
            }
        }
    };
}

anchored_overlay!(
    popover, PopoverContext, "Popover", popover,
    /// Name its content with an `attr:aria-label`.
    Popover, PopoverContent,
    {
        /// Blocks the page behind it.
        modal: bool = false => "modal",
    }
);
trigger!(PopoverTrigger, PopoverContext, "");

/// Closes on click, unless an `on:click` of yours calls `prevent_default()`.
#[component]
pub fn PopoverClose(
    #[prop(default = ButtonAppearance::Outline)] appearance: ButtonAppearance, #[prop(optional)] size: ButtonSize,
    /// For a button with only an icon.
    #[prop(optional, into)]
    aria_label: MaybeProp<String>,
    #[prop(optional, into)] class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let PopoverContext { zag } = PopoverContext::expect();
    let recipe = button_class(appearance, size);
    let props = move || Props::new().set("ariaLabel", optional(aria_label));
    view! {
        <button type="button" use:attach=zag.part_with("close", props) class=move || merge(&recipe, class)>
            {children()}
        </button>
    }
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
