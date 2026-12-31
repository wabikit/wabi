use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="flex flex-wrap gap-2">
            <Badge>"New"</Badge>
            <Badge appearance=BadgeAppearance::Secondary>"Draft"</Badge>
            <Badge appearance=BadgeAppearance::Outline>"Archived"</Badge>
            <Badge appearance=BadgeAppearance::Destructive>"Overdue"</Badge>
        </div>
    }
}
