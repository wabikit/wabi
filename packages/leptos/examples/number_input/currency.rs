use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let price = RwSignal::new(Some(12.5));

    view! {
        <NumberInput
            value=price
            name="price"
            aria_label="Price"
            format=NumberFormat::Currency
            currency="USD"
            step=0.5
            min=0.0
            class="w-40"
        />
    }
}
