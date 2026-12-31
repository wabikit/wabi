use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let fruit = RwSignal::new(String::new());
    let fruits =
        vec![SelectOption::new("apple", "Apple"), SelectOption::new("banana", "Banana"), SelectOption::new("cherry", "Cherry").disabled()];

    view! {
        <Select items=fruits.clone() value=fruit name="fruit" placeholder="Choose a fruit" class="w-72">
            <SelectTrigger attr:aria-label="Fruit">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {fruits.into_iter().map(|item| view! { <SelectItem value=item.value /> }).collect_view()}
            </SelectContent>
        </Select>
    }
}
