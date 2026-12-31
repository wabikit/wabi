use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <Drawer>
            <DrawerTrigger appearance=ButtonAppearance::Outline>"Open filters"</DrawerTrigger>
            <DrawerContent side=DrawerSide::Right>
                <DrawerHeader>
                    <DrawerTitle>"Filters"</DrawerTitle>
                    <DrawerDescription>"Narrow down the list."</DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                    <DrawerClose>"Done"</DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    }
}
