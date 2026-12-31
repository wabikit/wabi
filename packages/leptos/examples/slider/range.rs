use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let price = RwSignal::new(vec![20.0, 80.0]);

    view! {
        <Slider value=price name="price" class="max-w-sm">
            <SliderLabel>"Price: " {move || price.read()[0]} " to " {move || price.read()[1]}</SliderLabel>
            <SliderControl>
                <SliderTrack>
                    <SliderRange />
                </SliderTrack>
                <SliderThumb index=0 aria_label="Lowest price" />
                <SliderThumb index=1 aria_label="Highest price" />
            </SliderControl>
        </Slider>
    }
}
