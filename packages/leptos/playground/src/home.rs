use leptos::{ev, prelude::*};
use wabikit_leptos::*;

fn fruits() -> Vec<SelectOption> {
    vec![SelectOption::new("apple", "Apple"), SelectOption::new("banana", "Banana"), SelectOption::new("cherry", "Cherry").disabled()]
}

/// The fields a browser would send.
fn encode(event: &ev::SubmitEvent) -> String {
    use leptos::wasm_bindgen::JsCast;
    let form: web_sys::HtmlFormElement = event.target().unwrap().unchecked_into();
    let data = web_sys::FormData::new_with_form(&form).unwrap();
    web_sys::UrlSearchParams::new_with_str_sequence_sequence(&data).unwrap().to_string().into()
}

#[component]
pub fn App() -> impl IntoView {
    view! {
        <main class="mx-auto grid max-w-3xl gap-8 p-8">
            <h1 class="text-2xl font-bold">"Wabi for Leptos"</h1>
            <Overlays />
            <Forms />
            <Menus />
            <Content />
        </main>
    }
}

#[component]
fn Overlays() -> impl IntoView {
    let open = RwSignal::new(false);
    let mounted = RwSignal::new(true);
    view! {
        <section class="flex flex-wrap gap-2">
            {ButtonAppearance::ALL
                .iter()
                .map(|appearance| view! { <Button appearance=*appearance>{appearance.as_str()}</Button> })
                .collect_view()}
            <Button size=ButtonSize::Lg class="h-20" href="#top">"Tall link"</Button>
            <Button disabled=true>"Disabled"</Button>
        </section>

        <section class="flex flex-wrap gap-2">
            <Dialog open>
                <DialogTrigger appearance=ButtonAppearance::Outline>"Edit profile"</DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>"Edit profile"</DialogTitle>
                        <DialogDescription>"Change your name."</DialogDescription>
                    </DialogHeader>
                    <Input value="Wabi" attr:aria-label="Name" />
                    <DialogFooter>
                        <DialogCancel on:click=|event| event.prevent_default()>"Stay"</DialogCancel>
                        <DialogCancel>"Cancel"</DialogCancel>
                        <DialogAction on:click=move |_| open.set(false)>"Save"</DialogAction>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            <Button appearance=ButtonAppearance::Ghost on:click=move |_| open.set(true)>"Open from outside"</Button>
            <output data-testid="open">{move || open.get().to_string()}</output>

            <AlertDialog>
                <AlertDialogTrigger appearance=ButtonAppearance::Destructive>"Delete"</AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogTitle>"Are you sure?"</AlertDialogTitle>
                    <AlertDialogCancel>"Cancel"</AlertDialogCancel>
                    <AlertDialogAction>"Continue"</AlertDialogAction>
                </AlertDialogContent>
            </AlertDialog>

            <Drawer>
                <DrawerTrigger appearance=ButtonAppearance::Primary>"Open drawer"</DrawerTrigger>
                <DrawerContent side=DrawerSide::Left>
                    <DrawerTitle>"Filters"</DrawerTitle>
                    <DrawerClose attr:aria-label="Close">"X"</DrawerClose>
                </DrawerContent>
            </Drawer>

            <Show when=move || mounted.get()>
                <Dialog open=true>
                    <DialogContent attr:data-testid="temporary">
                        <DialogTitle>"Starts open"</DialogTitle>
                        <Button on:click=move |_| mounted.set(false)>"Destroy"</Button>
                    </DialogContent>
                </Dialog>
            </Show>
        </section>
    }
}

#[component]
fn Forms() -> impl IntoView {
    let items = RwSignal::new(fruits());
    let fruit = RwSignal::new(String::new());
    let terms = RwSignal::new(false);
    let some = RwSignal::new(false);
    let submitted = RwSignal::new(String::new());
    let (model, set_model) = signal("banana".to_string());
    let agree = RwSignal::new(false);
    let disabled = RwSignal::new(false);
    view! {
        <form
            class="grid max-w-sm gap-4"
            on:submit=move |event| {
                event.prevent_default();
                submitted.set(encode(&event));
            }
        >
            <Select items value=fruit name="fruit">
                <SelectTrigger attr:aria-label="Fruit">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectLabel>"Fruits"</SelectLabel>
                    <For each=move || items.get() key=|item| item.value.clone() let:item>
                        <SelectItem value=item.value />
                    </For>
                </SelectContent>
            </Select>
            <Checkbox checked=terms indeterminate=some name="terms" class="size-6">"Accept the " <b>"terms"</b></Checkbox>
            <Checkbox aria_label="No visible label" checked=true />
            <Button>"Send"</Button>
            <output data-testid="values">{move || format!("{}|{}|{}", fruit.get(), terms.get(), submitted.get())}</output>
        </form>

        <section class="grid max-w-sm gap-4">
            <Select items value=(model, set_model) portal=false attr:data-testid="inline">
                <SelectTrigger attr:aria-label="Model fruit">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <For each=move || items.get() key=|item| item.value.clone() let:item>
                        <SelectItem value=item.value />
                    </For>
                </SelectContent>
            </Select>
            <Switch checked=agree disabled>"Agree"</Switch>
            <Button size=ButtonSize::Sm on:click=move |_| disabled.update(|disabled| *disabled = !*disabled)>"Toggle disabled"</Button>
            <Button
                size=ButtonSize::Sm
                on:click=move |_| {
                    agree.set(false);
                    items.set(vec![SelectOption::new("kiwi", "Kiwi")]);
                    set_model.set("kiwi".into());
                    some.set(true);
                }
            >
                "Change from code"
            </Button>
            <output data-testid="forms">{move || format!("{}|{}", model.get(), agree.get())}</output>
        </section>
    }
}

#[component]
fn Menus() -> impl IntoView {
    let log = RwSignal::new(Vec::<String>::new());
    let add = move |entry: String| log.update(|log| log.push(entry));
    let grid = RwSignal::new(false);
    let mode = RwSignal::new("light".to_string());
    view! {
        <section class="flex gap-4">
            <DropdownMenu on_select=add>
                <DropdownMenuTrigger appearance=ButtonAppearance::Outline>"Open menu"</DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem value="edit" on_select=move |()| add("item:edit".into())>
                        "Edit " <DropdownMenuShortcut>"E"</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuCheckboxItem value="grid" checked=grid>"Show grid"</DropdownMenuCheckboxItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>"Mode"</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value=mode attr:aria-label="Mode">
                        <DropdownMenuRadioItem value="light">"Light mode"</DropdownMenuRadioItem>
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
                <ContextMenuTrigger>"Right click me"</ContextMenuTrigger>
                <ContextMenuContent>
                    <ContextMenuItem value="copy">"Copy"</ContextMenuItem>
                </ContextMenuContent>
            </ContextMenu>
            <output data-testid="log">{move || log.get().join(",")}</output>
            <output data-testid="menu-state">{move || format!("{} {}", grid.get(), mode.get())}</output>
        </section>
    }
}

#[component]
fn Content() -> impl IntoView {
    let name = RwSignal::new("Ada".to_string());
    view! {
        <section class="grid gap-4">
            <Card class="max-w-sm">
                <CardHeader>
                    <CardTitle>"Team plan"</CardTitle>
                    <CardDescription>"Five people can edit."</CardDescription>
                </CardHeader>
                <CardContent class="grid gap-2">
                    <Label r#for="name">"Name"</Label>
                    <Input value=name attr:id="name" />
                    <output data-testid="name">{move || name.get()}</output>
                </CardContent>
                <CardFooter>
                    <Badge appearance=BadgeAppearance::Secondary>"Beta"</Badge>
                </CardFooter>
            </Card>
            <Alert>
                <AlertTitle>"Update available"</AlertTitle>
                <AlertDescription>"Restart the app."</AlertDescription>
            </Alert>
        </section>
    }
}
