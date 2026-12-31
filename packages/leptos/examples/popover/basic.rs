use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <Popover>
            <PopoverTrigger appearance=ButtonAppearance::Outline>"Rename"</PopoverTrigger>
            <PopoverContent class="grid gap-3" attr:aria-label="Rename file">
                <Label r#for="file-name">"File name"</Label>
                <Input value="report.pdf" attr:id="file-name" />
                <PopoverClose>"Save"</PopoverClose>
            </PopoverContent>
        </Popover>
    }
}
