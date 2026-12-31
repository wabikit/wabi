use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let volume = RwSignal::new(40.0);

    view! {
        <Slider value=volume name="volume" class="max-w-sm">
            <SliderLabel>"Volume: " {volume}</SliderLabel>
            <SliderControl marks=vec![0.0.into(), SliderMark::new(50.0, "Half"), 100.0.into()]>
                <SliderTrack>
                    <SliderRange />
                </SliderTrack>
                <SliderThumb />
            </SliderControl>
        </Slider>
    }
}
