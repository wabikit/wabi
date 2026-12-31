use std::collections::HashMap;

use leptos::{context::Provider, prelude::*};

use crate::{
    ButtonAppearance, ButtonSize, Model,
    class::merge,
    components::button::trigger_class,
    floating::{Floating, anchored},
    icon::{CHECK, CHEVRON_RIGHT, DOT, Icon},
    kinds,
    part::{expect, parts},
    zag::{Props, Zag, attach, optional},
};

/// A menu or a submenu, as its parts see it.
#[derive(Clone, Copy)]
struct MenuContext {
    zag: Zag,
    portal: bool,
    /// Runs when the item with that value is chosen, at any depth.
    handlers: StoredValue<HashMap<String, Callback<()>>>,
    on_select: Option<Callback<String>>,
}

impl MenuContext {
    fn expect() -> Self {
        expect("DropdownMenu or ContextMenu")
    }
    fn choose(&self, value: String) {
        let handler = self.handlers.try_with_value(|handlers| handlers.get(&value).copied()).flatten();
        if let Some(handler) = handler {
            handler.run(());
        }
        if let Some(on_select) = self.on_select {
            on_select.run(value);
        }
    }
    fn on_choose(&self, value: &str, run: Callback<()>) {
        let (handlers, value) = (self.handlers, value.to_string());
        handlers.update_value(|handlers| {
            handlers.insert(value.clone(), run);
        });
        on_cleanup(move || {
            handlers.try_update_value(|handlers| handlers.remove(&value));
        });
    }
}

#[derive(Clone, Copy)]
struct RadioContext(Model<String>);

fn root(
    open: Model<bool>, on_select: Option<Callback<String>>, portal: bool, id: MaybeProp<String>, class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let handlers = StoredValue::new(HashMap::new());
    // The machine reports to the context that holds it.
    let context = StoredValue::new(None::<MenuContext>);
    let zag = Zag::new(
        kinds::menu,
        None,
        move || Props::new().set("id", optional(id)).set("open", open.get()).set("portal", portal),
        move |name, value| match name {
            "open" => open.set(value.is_truthy()),
            _ => choose(context, value.as_string()),
        },
    );
    let menu = MenuContext { zag, portal, handlers, on_select };
    context.set_value(Some(menu));
    view! {
        <Provider value=menu>
            <div class=move || merge("inline-block", class)>{children()}</div>
        </Provider>
    }
}

fn choose(context: StoredValue<Option<MenuContext>>, value: Option<String>) {
    if let (Some(Some(context)), Some(value)) = (context.try_get_value(), value) {
        context.choose(value);
    }
}

fn sub(class: MaybeProp<String>, children: Children) -> impl IntoView {
    let parent = MenuContext::expect();
    let zag = Zag::new(
        kinds::menu,
        Some(parent.zag),
        move || Props::new().set("portal", parent.portal),
        move |name, value| {
            if let ("select", Some(value)) = (name, value.as_string()) {
                parent.choose(value);
            }
        },
    );
    view! {
        <Provider value=MenuContext { zag, ..parent }>
            <div class=move || merge("contents", class)>{children()}</div>
        </Provider>
    }
}

fn content(positioner: &'static str, recipe: &'static str, class: MaybeProp<String>, children: Children) -> impl IntoView {
    let MenuContext { zag, .. } = MenuContext::expect();
    let content = view! {
        <div use:attach=zag.part("content") role="menu" data-state="closed" inert hidden class=move || merge(recipe, class)>
            {children()}
        </div>
    };
    Floating::new(content, move |content| anchored(zag, positioner, content))
}

fn item(
    recipe: &'static str, value: String, disabled: Signal<bool>, on_select: Option<Callback<()>>, class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let context = MenuContext::expect();
    if let Some(on_select) = on_select {
        context.on_choose(&value, on_select);
    }
    let props = move || Props::new().set("value", &*value).set("disabled", disabled.get());
    view! {
        <div role="menuitem" use:attach=context.zag.part_with("item", props) class=move || merge(recipe, class)>
            {children()}
        </div>
    }
}

/// A checkbox or radio item.
struct OptionItem {
    kind: &'static str,
    icon: &'static str,
    recipe: &'static str,
    indicator: &'static str,
    checked: Signal<bool>,
    run: Callback<()>,
}

fn option(
    OptionItem { kind, icon, recipe, indicator, checked, run }: OptionItem, value: String, disabled: Signal<bool>,
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let context = MenuContext::expect();
    context.on_choose(&value, run);
    let props = move || Props::new().set("type", kind).set("value", &*value).set("disabled", disabled.get()).set("checked", checked.get());
    view! {
        <div
            role=if kind == "radio" { "menuitemradio" } else { "menuitemcheckbox" }
            aria-checked=checked.get_untracked().to_string()
            use:attach=context.zag.part_with("option", props)
            class=move || merge(recipe, class)
        >
            <span hidden=move || !checked.get() class=indicator>
                <Icon path=icon class="h-4 w-4" />
            </span>
            {children()}
        </div>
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
            #[prop(optional, into)] open: Model<bool>,
            /// Receives the value of the chosen item, at any depth.
            #[prop(optional, into)] on_select: Option<Callback<String>>,
            /// Moves the content under `<body>`.
            #[prop(default = true)] portal: bool,
            #[prop(optional, into)] id: MaybeProp<String>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            root(open, on_select, portal, id, class, children)
        }

        /// Unstyled until it has an `appearance` or a `size`; then it looks like a Button.
        #[component]
        pub fn $trigger(
            #[prop(optional)] appearance: Option<ButtonAppearance>,
            #[prop(optional)] size: Option<ButtonSize>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            let MenuContext { zag, .. } = MenuContext::expect();
            let recipe = trigger_class(appearance, size);
            view! { <button type="button" use:attach=zag.part($trigger_part) class=move || merge(&recipe, class)>{children()}</button> }
        }

        #[component]
        pub fn $content(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
            content($recipe::POSITIONER, $recipe::CONTENT, class, children)
        }

        #[component]
        pub fn $item(
            #[prop(into)] value: String,
            #[prop(optional, into)] disabled: Signal<bool>,
            #[prop(optional, into)] on_select: Option<Callback<()>>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            item($recipe::ITEM, value, disabled, on_select, class, children)
        }

        #[component]
        pub fn $checkbox(
            #[prop(into)] value: String,
            #[prop(optional, into)] checked: Model<bool>,
            #[prop(optional, into)] disabled: Signal<bool>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            let kind = OptionItem {
                kind: "checkbox", icon: CHECK, recipe: $recipe::CHECKBOX_ITEM, indicator: $recipe::ITEM_INDICATOR,
                checked: Signal::derive(move || checked.get()),
                run: Callback::new(move |()| checked.set(!checked.get_untracked())),
            };
            option(kind, value, disabled, class, children)
        }

        /// Give it an `attr:aria-label`.
        #[component]
        pub fn $group(
            /// The value of the chosen item.
            #[prop(optional, into)] value: Model<String>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            view! { <Provider value=RadioContext(value)><div role="group" class=move || class.get()>{children()}</div></Provider> }
        }

        #[component]
        pub fn $radio(
            #[prop(into)] value: String,
            #[prop(optional, into)] disabled: Signal<bool>,
            #[prop(optional, into)] class: MaybeProp<String>,
            children: Children,
        ) -> impl IntoView {
            let RadioContext(group) = expect(concat!(stringify!($group)));
            let (own, chosen) = (value.clone(), value.clone());
            let kind = OptionItem {
                kind: "radio", icon: DOT, recipe: $recipe::RADIO_ITEM, indicator: $recipe::ITEM_INDICATOR,
                checked: Signal::derive(move || group.get() == own),
                run: Callback::new(move |()| group.set(chosen.clone())),
            };
            option(kind, value, disabled, class, children)
        }

        #[component]
        pub fn $sub(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
            sub(class, children)
        }

        #[component]
        pub fn $sub_trigger(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
            let MenuContext { zag, .. } = MenuContext::expect();
            view! {
                <div role="menuitem" use:attach=zag.part("subTrigger") class=move || merge($recipe::SUB_TRIGGER, class)>
                    {children()}
                    <Icon path=CHEVRON_RIGHT class="ml-auto h-4 w-4 shrink-0" />
                </div>
            }
        }

        #[component]
        pub fn $sub_content(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
            content($recipe::POSITIONER, $recipe::SUB_CONTENT, class, children)
        }

        #[component]
        pub fn $label(#[prop(optional, into)] class: MaybeProp<String>, children: Children) -> impl IntoView {
            view! { <div role="none" class=move || merge($recipe::LABEL, class)>{children()}</div> }
        }

        #[component]
        pub fn $separator(#[prop(optional, into)] class: MaybeProp<String>) -> impl IntoView {
            view! { <div role="separator" class=move || merge($recipe::SEPARATOR, class)></div> }
        }

        parts! { $shortcut = span $recipe::SHORTCUT; }
    };
}

use crate::recipes::{context_menu, dropdown_menu};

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
