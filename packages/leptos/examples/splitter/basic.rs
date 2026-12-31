use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let sizes = RwSignal::new(vec![30.0, 70.0]);
    let panels = vec![SplitterLimits::new("list").min(20.0), SplitterLimits::new("detail").min(30.0)];

    view! {
        <div class="h-48">
            <Splitter size=sizes panels class="rounded-md border border-border">
                <SplitterPanel id="list" class="p-4 text-sm">"List"</SplitterPanel>
                <SplitterResizeTrigger id="list:detail" aria_label="Resize the list" />
                <SplitterPanel id="detail" class="p-4 text-sm">"Detail"</SplitterPanel>
            </Splitter>
        </div>
    }
}
