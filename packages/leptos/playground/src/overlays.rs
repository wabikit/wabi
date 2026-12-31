use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Overlays() -> impl IntoView {
    let log = RwSignal::new(Vec::<String>::new());
    let add = move |entry: String| log.update(|log| log.push(entry));
    let grid = RwSignal::new(false);
    let theme = RwSignal::new("light".to_string());
    let outline = ButtonAppearance::Outline;
    view! {
        <div class="flex flex-wrap items-start gap-4">
            <AlertDialog>
                <AlertDialogTrigger appearance=ButtonAppearance::Destructive>"Delete"</AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>"Are you sure?"</AlertDialogTitle>
                        <AlertDialogDescription>"No way back."</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>"Cancel"</AlertDialogCancel>
                        <AlertDialogAction>"Continue"</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <Drawer>
                <DrawerTrigger appearance=outline>"Open drawer"</DrawerTrigger>
                <DrawerContent side=DrawerSide::Left>
                    <DrawerTitle>"Filters"</DrawerTitle>
                    <DrawerDescription>"Narrow it down."</DrawerDescription>
                    <DrawerClose attr:aria-label="Close">"×"</DrawerClose>
                </DrawerContent>
            </Drawer>
            <Tooltip open_delay=0>
                <TooltipTrigger appearance=outline>"Hint"</TooltipTrigger>
                <TooltipContent>"Helpful text"</TooltipContent>
            </Tooltip>
            <Popover>
                <PopoverTrigger appearance=outline>"Open popover"</PopoverTrigger>
                <PopoverContent attr:aria-label="Settings">"Popover body " <PopoverClose>"Done"</PopoverClose></PopoverContent>
            </Popover>
            <HoverCard open_delay=0>
                <HoverCardTrigger>"@wabi"</HoverCardTrigger>
                <HoverCardContent>"Profile card"</HoverCardContent>
            </HoverCard>
            <DropdownMenu on_select=add>
                <DropdownMenuTrigger appearance=outline>"Open menu"</DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>"Actions"</DropdownMenuLabel>
                    <DropdownMenuItem value="edit" on_select=move |()| add("item:edit".into())>
                        "Edit " <DropdownMenuShortcut>"⌘E"</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem value="nope" disabled=true>"Disabled"</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem value="grid" checked=grid>"Show grid"</DropdownMenuCheckboxItem>
                    <DropdownMenuRadioGroup value=theme attr:aria-label="Theme">
                        <DropdownMenuRadioItem value="light">"Light"</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="dark">"Dark mode"</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>"Share"</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem value="mail" on_select=move |()| add("item:mail".into())>"Email"</DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                </DropdownMenuContent>
            </DropdownMenu>
            <ContextMenu on_select=add>
                <ContextMenuTrigger class="rounded-md border border-dashed p-4 text-sm">"Right click me"</ContextMenuTrigger>
                <ContextMenuContent>
                    <ContextMenuItem value="copy">"Copy"</ContextMenuItem>
                </ContextMenuContent>
            </ContextMenu>
            <Command>
                <CommandTrigger>"Search commands"</CommandTrigger>
                <CommandDialog on_select=add>
                    <CommandInput />
                    <CommandEmpty>"No results."</CommandEmpty>
                    <CommandList>
                        <CommandGroup heading="Files">
                            <CommandItem value="new" shortcut="⌘N" on_select=move |()| add("item:new".into())>"New file"</CommandItem>
                            <CommandItem value="open">"Open file"</CommandItem>
                        </CommandGroup>
                        <CommandGroup heading="App">
                            <CommandItem value="quit">"Quit"</CommandItem>
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>
            </Command>
            <Button on:click=|_| _ = show_toast(Toast::new("Saved").description("All good").duration(800))>"Short toast"</Button>
            <Button
                appearance=outline
                on:click=|_| _ = show_toast(Toast::new("Sticky").appearance(ToastAppearance::Success).duration(0))
            >
                "Sticky toast"
            </Button>
        </div>
        <output data-testid="log">{move || log.get().join(",")}</output>
        <output data-testid="menu-state">{move || format!("{} {}", grid.get(), theme.get())}</output>
        <Toaster placement=ToasterPlacement::BottomRight />
    }
}
