use dioxus::prelude::*;
use wabikit_dioxus::*;

fn main() {
    dioxus::launch(App);
}

/// Switches `data-<key>` of the page between two values.
fn toggle(key: &str, on: &str, off: &str) {
    document::eval(&format!("const d = document.documentElement.dataset; d.{key} = d.{key} === '{on}' ? '{off}' : '{on}'"));
}

#[component]
fn App() -> Element {
    // Effects run once the page works, also when the server rendered it.
    use_effect(|| _ = document::eval("document.documentElement.dataset.ready = ''"));
    let small = ButtonSize::Sm;
    let outline = ButtonAppearance::Outline;
    rsx! {
        main { class: "mx-auto grid max-w-3xl gap-10 p-10",
            header { class: "flex flex-wrap items-center gap-2",
                h1 { class: "mr-auto text-2xl font-semibold", "Wabi for Dioxus" }
                Button { appearance: outline, size: small, onclick: |_| toggle("mode", "dark", "light"), "Dark" }
                Button { appearance: outline, size: small, onclick: |_| toggle("theme", "rose", "default"), "Rose" }
            }
            Overlays {}
            Forms {}
            Navigation {}
            Content {}
        }
        Toaster { placement: ToasterPlacement::BottomRight }
    }
}

#[component]
fn Overlays() -> Element {
    let mut open = use_signal(|| false);
    let mut mounted = use_signal(|| true);
    let mut lines = use_signal(|| 0);
    rsx! {
        section { class: "flex flex-wrap gap-2",
            for appearance in ButtonAppearance::ALL {
                Button { appearance: *appearance, {appearance.as_str()} }
            }
            Button { size: ButtonSize::Lg, class: "h-20", href: "#top", "Tall link" }
            Button { disabled: true, "Disabled" }
        }

        section { class: "flex flex-wrap gap-2",
            Dialog { open,
                DialogTrigger { appearance: ButtonAppearance::Outline, "Edit profile" }
                DialogContent {
                    DialogHeader {
                        DialogTitle { "Edit profile" }
                        DialogDescription { "Change your name." }
                    }
                    Input { value: "Wabi", aria_label: "Name" }
                    for line in 0..lines() {
                        p { key: "{line}", "Line {line}" }
                    }
                    DialogFooter {
                        DialogCancel { onclick: move |event: MouseEvent| event.prevent_default(), "Stay" }
                        DialogCancel { "Cancel" }
                        Button { onclick: move |_| lines += 1, "Add line" }
                        DialogAction { onclick: move |_| open.set(false), "Save" }
                    }
                }
            }
            Button { appearance: ButtonAppearance::Ghost, onclick: move |_| open.set(true), "Open from outside" }
            output { "data-testid": "open", "{open}" }

            AlertDialog {
                AlertDialogTrigger { appearance: ButtonAppearance::Destructive, "Delete" }
                AlertDialogContent {
                    AlertDialogTitle { "Are you sure?" }
                    AlertDialogCancel { "Cancel" }
                    AlertDialogAction { "Continue" }
                }
            }

            Drawer {
                DrawerTrigger { appearance: ButtonAppearance::Primary, "Open drawer" }
                DrawerContent { side: DrawerSide::Left,
                    DrawerTitle { "Filters" }
                    DrawerClose { aria_label: "Close", "X" }
                }
            }

            if mounted() {
                Dialog { open: true,
                    DialogContent { "data-testid": "temporary",
                        DialogTitle { "Starts open" }
                        Button { onclick: move |_| mounted.set(false), "Destroy" }
                    }
                }
            }
        }
    }
}

fn fruits() -> Vec<SelectOption> {
    vec![SelectOption::new("apple", "Apple"), SelectOption::new("banana", "Banana"), SelectOption::new("cherry", "Cherry").disabled()]
}

#[component]
fn Forms() -> Element {
    let mut items = use_signal(fruits);
    let fruit = use_signal(String::new);
    let terms = use_signal(|| false);
    let mut some = use_signal(|| false);
    let mut submitted = use_signal(String::new);
    let mut model = use_signal(|| "banana".to_string());
    let write = use_callback(move |value| model.set(value));
    let mut agree = use_signal(|| false);
    let mut disabled = use_signal(|| false);
    rsx! {
        form {
            class: "grid max-w-sm gap-4",
            onsubmit: move |event| {
                event.prevent_default();
                let mut fields: Vec<_> = event
                    .values()
                    .into_iter()
                    .filter_map(|(name, value)| match value {
                        FormValue::Text(value) => Some(format!("{name}={value}")),
                        FormValue::File(_) => None,
                    })
                    .collect();
                fields.sort();
                submitted.set(fields.join("&"));
            },
            Select { items, value: fruit, name: "fruit",
                SelectTrigger { aria_label: "Fruit", SelectValue {} }
                SelectContent {
                    SelectLabel { "Fruits" }
                    for item in items() {
                        SelectItem { key: "{item.value}", value: item.value }
                    }
                }
            }
            Checkbox { checked: terms, indeterminate: some, name: "terms", class: "size-6", "Accept the " b { "terms" } }
            Checkbox { aria_label: "No visible label", checked: true }
            Button { "Send" }
            output { "data-testid": "values", "{fruit}|{terms}|{submitted}" }
        }

        section { class: "grid max-w-sm gap-4",
            Select { items, value: (ReadSignal::from(model), write), portal: false, "data-testid": "inline",
                SelectTrigger { aria_label: "Model fruit", SelectValue {} }
                SelectContent {
                    for item in items() {
                        SelectItem { key: "{item.value}", value: item.value }
                    }
                }
            }
            Switch { checked: agree, disabled: disabled(), "Agree" }
            Button { size: ButtonSize::Sm, onclick: move |_| disabled.toggle(), "Toggle disabled" }
            Button {
                size: ButtonSize::Sm,
                onclick: move |_| {
                    agree.set(false);
                    items.set(vec![SelectOption::new("kiwi", "Kiwi")]);
                    model.set("kiwi".into());
                    some.set(true);
                },
                "Change from code"
            }
            output { "data-testid": "forms", "{model}|{agree}" }
        }
    }
}

#[component]
fn Navigation() -> Element {
    let mut tab = use_signal(|| "one".to_string());
    rsx! {
        Accordion { value: vec!["a"],
            AccordionItem { value: "a",
                AccordionHeader { level: 2, AccordionTrigger { "First" } }
                AccordionContent { "First body" }
            }
            AccordionItem { value: "b",
                AccordionHeader { level: 2, AccordionTrigger { "Second" } }
                AccordionContent { "Second body" }
            }
        }
        Collapsible {
            CollapsibleTrigger { "More details" }
            CollapsibleContent { "Hidden body" }
        }
        Tabs { value: tab, variant: TabsVariant::Underline,
            TabsList { aria_label: "Sections",
                TabsTrigger { value: "one", "One" }
                TabsTrigger { value: "off", disabled: true, "Off" }
                TabsTrigger { value: "two", "Two" }
            }
            TabsContent { value: "one", "Panel one" }
            TabsContent { value: "two", "Panel two" }
        }
        div { class: "flex gap-2",
            Button { onclick: move |_| tab.set("one".into()), "First tab" }
            Button { onclick: |_| _ = show_toast(Toast::new("Saved").description("All good").duration(800)), "Short toast" }
            Button {
                appearance: ButtonAppearance::Outline,
                onclick: |_| _ = show_toast(Toast::new("Sticky").appearance(ToastAppearance::Success).duration(0)),
                "Sticky toast"
            }
        }
    }
}

#[component]
fn Content() -> Element {
    let name = use_signal(|| "Ada".to_string());
    let notes = use_signal(|| "Some <b> & notes".to_string());
    rsx! {
        section { class: "grid gap-4",
            Card { class: "max-w-sm",
                CardHeader {
                    CardTitle { "Team plan" }
                    CardDescription { "Five people can edit." }
                }
                CardContent { class: "grid gap-2",
                    Label { r#for: "name", "Name" }
                    Input { value: name, id: "name" }
                    output { "data-testid": "name", "{name}" }
                    Textarea { value: notes, aria_label: "Notes" }
                    output { "data-testid": "notes", "{notes}" }
                }
                CardFooter {
                    Badge { appearance: BadgeAppearance::Secondary, "Beta" }
                }
            }
            Alert {
                AlertTitle { "Update available" }
                AlertDescription { "Restart the app." }
            }
        }
    }
}
