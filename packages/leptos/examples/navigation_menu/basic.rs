use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <NavigationMenu attr:aria-label="Main">
            <NavigationMenuList>
                <NavigationMenuItem value="products">
                    <NavigationMenuTrigger>"Products"</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <NavigationMenuLink href="#">"Editor"</NavigationMenuLink>
                        <NavigationMenuLink href="#">"Calendar"</NavigationMenuLink>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem value="company">
                    <NavigationMenuTrigger>"Company"</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <NavigationMenuLink href="#">"About us"</NavigationMenuLink>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    }
}
