use dioxus::prelude::*;

use crate::{
    ButtonAppearance, ButtonSize, Model,
    class::merge,
    components::button::trigger_class,
    icon::{CHECK, CHEVRON_RIGHT, DOT, Icon},
    kinds,
    model::{Bound, use_model},
    part::{Handlers, expect, parts, use_anchored, use_first},
    recipes::{context_menu, dropdown_menu},
    zag::{Props, Zag, use_part, use_zag},
};

/// A menu or a submenu, as its parts see it.
#[derive(Clone, Copy)]
struct MenuContext {
    zag: Zag,
    portal: bool,
    /// Runs when the item with that value is chosen, at any depth.
    handlers: Handlers,
    on_select: EventHandler<String>,
}

impl MenuContext {
    fn expect() -> Self {
        expect("DropdownMenu or ContextMenu")
    }
}
fn choose(handlers: Handlers, on_select: EventHandler<String>, value: String) {
    handlers.run(&value);
    on_select.call(value);
}

#[derive(Clone, Copy)]
struct RadioContext(Bound<String>);

fn use_root(open: Model<bool>, on_select: EventHandler<String>, portal: bool, id: Option<String>) {
    let open = use_model(open);
    let handlers = use_hook(Handlers::new);
    // Submenus report here too, so they always reach the latest handler.
    let on_select = use_callback(move |value| on_select.call(value));
    let props = Props::new().set("id", id).set("open", open.get()).set("portal", portal);
    let zag = use_zag(kinds::menu, None, props, move |name, value| match (name, value.as_string()) {
        ("open", _) => open.set(value.is_truthy()),
        (_, Some(value)) => choose(handlers, on_select, value),
        _ => {}
    });
    use_context_provider(|| MenuContext { zag, portal, handlers, on_select });
}

fn use_sub() {
    let parent = MenuContext::expect();
    let zag = use_zag(kinds::menu, Some(parent.zag), Props::new().set("portal", parent.portal), move |name, value| {
        if let ("select", Some(value)) = (name, value.as_string()) {
            choose(parent.handlers, parent.on_select, value);
        }
    });
    use_context_provider(|| MenuContext { zag, ..parent });
}

fn use_content(positioner: &'static str, class: String, attributes: Vec<Attribute>, children: Element) -> Element {
    let MenuContext { zag, .. } = MenuContext::expect();
    let onmounted = use_part(zag, "content", Props::new());
    let content = rsx! {
        div { onmounted, role: "menu", "data-state": "closed", inert: true, hidden: true, class, ..attributes, {children} }
    };
    use_anchored(zag, positioner, content)
}

/// A checkbox or radio item.
struct OptionItem {
    kind: &'static str,
    role: &'static str,
    icon: &'static str,
    indicator: &'static str,
    checked: bool,
    run: EventHandler<()>,
}

fn use_option(
    OptionItem { kind, role, icon, indicator, checked, run }: OptionItem, value: String, disabled: bool, class: String,
    attributes: Vec<Attribute>, children: Element,
) -> Element {
    let context = MenuContext::expect();
    context.handlers.use_item(&value, run);
    let props = Props::new().set("type", kind).set("value", value).set("disabled", disabled).set("checked", checked);
    let onmounted = use_part(context.zag, "option", props);
    let first = use_first(if checked { "true" } else { "false" });
    rsx! {
        div { role, "aria-checked": first, onmounted, class, ..attributes,
            span { hidden: !checked, class: indicator,
                Icon { path: icon, class: "h-4 w-4" }
            }
            {children}
        }
    }
}

macro_rules! menu {
    (
        $recipe:ident, $trigger_part:literal, $(#[$doc:meta])* $root:ident, $trigger:ident, $content:ident, $item:ident, $checkbox:ident,
        $group:ident, $radio:ident, $sub:ident, $sub_trigger:ident, $sub_content:ident, $label:ident, $separator:ident, $shortcut:ident
    ) => {
        $(#[$doc])*
        #[component]
        pub fn $root(
            /// Bind it to open or close from your code.
            #[props(default, into)] open: Model<bool>,
            /// Receives the value of the chosen item, at any depth.
            #[props(default)] on_select: EventHandler<String>,
            /// Moves the content to the end of the app.
            #[props(default = true)] portal: bool,
            #[props(into)] id: Option<String>,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            use_root(open, on_select, portal, id);
            rsx! { div { class: merge("inline-block", &class), ..attributes, {children} } }
        }

        /// Unstyled until it has an `appearance` or a `size`; then it looks like a Button.
        #[component]
        pub fn $trigger(
            #[props(default)] appearance: Option<ButtonAppearance>,
            #[props(default)] size: Option<ButtonSize>,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            /// Runs first: `prevent_default()` skips the built-in behavior.
            #[props(default)] onclick: EventHandler<MouseEvent>,
            #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let onmounted = use_part(MenuContext::expect().zag, $trigger_part, Props::new());
            let class = merge(&trigger_class(appearance, size), &class);
            rsx! { button { r#type: "button", onmounted, onclick, class, ..attributes, {children} } }
        }

        #[component]
        pub fn $content(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            use_content($recipe::POSITIONER, merge($recipe::CONTENT, &class), attributes, children)
        }

        #[component]
        pub fn $item(
            #[props(into)] value: String,
            #[props(default)] disabled: bool,
            #[props(default)] on_select: EventHandler<()>,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let context = MenuContext::expect();
            context.handlers.use_item(&value, on_select);
            let onmounted = use_part(context.zag, "item", Props::new().set("value", value).set("disabled", disabled));
            rsx! { div { role: "menuitem", onmounted, class: merge($recipe::ITEM, &class), ..attributes, {children} } }
        }

        #[component]
        pub fn $checkbox(
            #[props(into)] value: String,
            #[props(default, into)] checked: Model<bool>,
            #[props(default)] disabled: bool,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let checked = use_model(checked);
            let item = OptionItem {
                kind: "checkbox", role: "menuitemcheckbox", icon: CHECK, indicator: $recipe::ITEM_INDICATOR,
                checked: checked.get(),
                run: use_callback(move |()| checked.set(!checked.peek())),
            };
            use_option(item, value, disabled, merge($recipe::CHECKBOX_ITEM, &class), attributes, children)
        }

        /// Give it an `aria_label`.
        #[component]
        pub fn $group(
            /// The value of the chosen item.
            #[props(default, into)] value: Model<String>,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let value = use_model(value);
            use_context_provider(|| RadioContext(value));
            rsx! { div { role: "group", ..attributes, {children} } }
        }

        #[component]
        pub fn $radio(
            #[props(into)] value: String,
            #[props(default)] disabled: bool,
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let RadioContext(group) = expect(stringify!($group));
            let own = value.clone();
            let item = OptionItem {
                kind: "radio", role: "menuitemradio", icon: DOT, indicator: $recipe::ITEM_INDICATOR,
                checked: group.get() == value,
                run: use_callback(move |()| group.set(own.clone())),
            };
            use_option(item, value, disabled, merge($recipe::RADIO_ITEM, &class), attributes, children)
        }

        #[component]
        pub fn $sub(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            use_sub();
            rsx! { div { class: merge("contents", &class), ..attributes, {children} } }
        }

        #[component]
        pub fn $sub_trigger(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            let onmounted = use_part(MenuContext::expect().zag, "subTrigger", Props::new());
            rsx! {
                div { role: "menuitem", onmounted, class: merge($recipe::SUB_TRIGGER, &class), ..attributes,
                    {children}
                    Icon { path: CHEVRON_RIGHT, class: "ml-auto h-4 w-4 shrink-0" }
                }
            }
        }

        #[component]
        pub fn $sub_content(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            use_content($recipe::POSITIONER, merge($recipe::SUB_CONTENT, &class), attributes, children)
        }

        #[component]
        pub fn $label(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
            children: Element,
        ) -> Element {
            rsx! { div { role: "none", class: merge($recipe::LABEL, &class), ..attributes, {children} } }
        }

        #[component]
        pub fn $separator(
            /// Your classes win over the built-in ones.
            #[props(default, into)] class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
        ) -> Element {
            rsx! { div { role: "separator", class: merge($recipe::SEPARATOR, &class), ..attributes } }
        }

        parts! { $shortcut = span $recipe::SHORTCUT; }
    };
}

menu!(
    dropdown_menu,
    "trigger",
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut
);
menu!(
    context_menu,
    "contextTrigger",
    /// Opens on right click or long press on the trigger.
    ContextMenu,
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuCheckboxItem,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSub,
    ContextMenuSubTrigger,
    ContextMenuSubContent,
    ContextMenuLabel,
    ContextMenuSeparator,
    ContextMenuShortcut
);
