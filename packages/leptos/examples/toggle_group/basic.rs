use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let align = RwSignal::new(vec!["left".to_string()]);
    let styles = RwSignal::new(vec!["bold".to_string()]);

    view! {
        <div class="flex flex-wrap gap-6">
            <ToggleGroup value=align name="align" attr:aria-label="Alignment">
                <ToggleGroupItem value="left">"Left"</ToggleGroupItem>
                <ToggleGroupItem value="center">"Center"</ToggleGroupItem>
                <ToggleGroupItem value="right">"Right"</ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup value=styles multiple=true attr:aria-label="Text style">
                <ToggleGroupItem value="bold">"Bold"</ToggleGroupItem>
                <ToggleGroupItem value="italic">"Italic"</ToggleGroupItem>
            </ToggleGroup>
        </div>
    }
}
