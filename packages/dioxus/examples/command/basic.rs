use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut last = use_signal(|| "nothing yet".to_string());

    rsx! {
        Command {
            CommandTrigger { "Search commands" }
            CommandDialog { on_select: move |value| last.set(value),
                CommandInput {}
                CommandEmpty { "No results." }
                CommandList {
                    CommandGroup { heading: "File",
                        CommandItem { value: "new", shortcut: "⌘N", "New file" }
                        CommandItem { value: "open", shortcut: "⌘O", "Open file" }
                    }
                    CommandGroup { heading: "App",
                        CommandItem { value: "settings", "Settings" }
                    }
                }
            }
        }
        p { class: "mt-4 text-sm text-muted-foreground", "Last command: {last}" }
    }
}
