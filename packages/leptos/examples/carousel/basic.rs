use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let page = RwSignal::new(0);

    view! {
        <Carousel page slide_count=3 class="max-w-md" attr:aria-label="Photos">
            <CarouselItemGroup>
                {(0..3)
                    .map(|index| {
                        view! {
                            <CarouselItem index>
                                <div class="grid h-40 place-items-center rounded-md bg-muted">
                                    {format!("Slide {}", index + 1)}
                                </div>
                            </CarouselItem>
                        }
                    })
                    .collect_view()}
            </CarouselItemGroup>
            <CarouselControl>
                <CarouselPrevTrigger />
                <CarouselIndicatorGroup>
                    {(0..3).map(|index| view! { <CarouselIndicator index /> }).collect_view()}
                </CarouselIndicatorGroup>
                <CarouselNextTrigger />
            </CarouselControl>
        </Carousel>
    }
}
