use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let last = RwSignal::new("nothing yet".to_string());

    view! {
        <Command>
            <CommandTrigger>"Search commands"</CommandTrigger>
            <CommandDialog on_select=move |value: String| last.set(value)>
                <CommandInput />
                <CommandEmpty>"No results."</CommandEmpty>
                <CommandList>
                    <CommandGroup heading="File">
                        <CommandItem value="new" shortcut="⌘N">"New file"</CommandItem>
                        <CommandItem value="open" shortcut="⌘O">"Open file"</CommandItem>
                    </CommandGroup>
                    <CommandGroup heading="App">
                        <CommandItem value="settings">"Settings"</CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </Command>
        <p class="mt-4 text-sm text-muted-foreground">"Last command: " {last}</p>
    }
}
