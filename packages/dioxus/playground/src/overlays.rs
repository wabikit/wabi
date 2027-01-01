use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Overlays() -> Element {
    let mut log = use_signal(Vec::<String>::new);
    let add = use_callback(move |entry: String| log.write().push(entry));
    let grid = use_signal(|| false);
    let theme = use_signal(|| "light".to_string());
    let outline = ButtonAppearance::Outline;
    rsx! {
        div { class: "flex flex-wrap items-start gap-4",
            AlertDialog {
                AlertDialogTrigger { appearance: ButtonAppearance::Destructive, "Delete" }
                AlertDialogContent {
                    AlertDialogHeader {
                        AlertDialogTitle { "Are you sure?" }
                        AlertDialogDescription { "No way back." }
                    }
                    AlertDialogFooter {
                        AlertDialogCancel { "Cancel" }
                        AlertDialogAction { "Continue" }
                    }
                }
            }
            Drawer {
                DrawerTrigger { appearance: outline, "Open drawer" }
                DrawerContent { side: DrawerSide::Left,
                    DrawerTitle { "Filters" }
                    DrawerDescription { "Narrow it down." }
                    DrawerClose { aria_label: "Close", "×" }
                }
            }
            Tooltip { open_delay: 0,
                TooltipTrigger { appearance: outline, "Hint" }
                TooltipContent { "Helpful text" }
            }
            Popover {
                PopoverTrigger { appearance: outline, "Open popover" }
                PopoverContent { aria_label: "Settings",
                    "Popover body "
                    PopoverClose { "Done" }
                }
            }
            HoverCard { open_delay: 0,
                HoverCardTrigger { "@wabi" }
                HoverCardContent { "Profile card" }
            }
            DropdownMenu { on_select: add,
                DropdownMenuTrigger { appearance: outline, "Open menu" }
                DropdownMenuContent {
                    DropdownMenuLabel { "Actions" }
                    DropdownMenuItem { value: "edit", on_select: move |()| add("item:edit".into()),
                        "Edit "
                        DropdownMenuShortcut { "⌘E" }
                    }
                    DropdownMenuItem { value: "nope", disabled: true, "Disabled" }
                    DropdownMenuSeparator {}
                    DropdownMenuCheckboxItem { value: "grid", checked: grid, "Show grid" }
                    DropdownMenuRadioGroup { value: theme, aria_label: "Theme",
                        DropdownMenuRadioItem { value: "light", "Light" }
                        DropdownMenuRadioItem { value: "dark", "Dark mode" }
                    }
                    DropdownMenuSub {
                        DropdownMenuSubTrigger { "Share" }
                        DropdownMenuSubContent {
                            DropdownMenuItem { value: "mail", on_select: move |()| add("item:mail".into()), "Email" }
                        }
                    }
                }
            }
            ContextMenu { on_select: add,
                ContextMenuTrigger { class: "rounded-md border border-dashed p-4 text-sm", "Right click me" }
                ContextMenuContent {
                    ContextMenuItem { value: "copy", "Copy" }
                }
            }
            Command {
                CommandTrigger { "Search commands" }
                CommandDialog { on_select: add,
                    CommandInput {}
                    CommandEmpty { "No results." }
                    CommandList {
                        CommandGroup { heading: "Files",
                            CommandItem { value: "new", shortcut: "⌘N", on_select: move |()| add("item:new".into()), "New file" }
                            CommandItem { value: "open", "Open file" }
                        }
                        CommandGroup { heading: "App",
                            CommandItem { value: "quit", "Quit" }
                        }
                    }
                }
            }
            Button { onclick: |_| _ = show_toast(Toast::new("Saved").description("All good").duration(800)), "Short toast" }
            Button {
                appearance: outline,
                onclick: |_| _ = show_toast(Toast::new("Sticky").appearance(ToastAppearance::Success).duration(0)),
                "Sticky toast"
            }
        }
        output { "data-testid": "log", {log.read().join(",")} }
        output { "data-testid": "menu-state", "{grid} {theme}" }
        Toaster { placement: ToasterPlacement::BottomRight }
    }
}
