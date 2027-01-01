use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let page = use_signal(|| 0);

    rsx! {
        Carousel {
            page,
            slide_count: 3,
            class: "max-w-md",
            aria_label: "Photos",
            CarouselItemGroup {
                for index in 0..3 {
                    CarouselItem { key: "{index}", index,
                        div { class: "grid h-40 place-items-center rounded-md bg-muted",
                            "Slide {index + 1}"
                        }
                    }
                }
            }
            CarouselControl {
                CarouselPrevTrigger {}
                CarouselIndicatorGroup {
                    for index in 0..3 {
                        CarouselIndicator { key: "{index}", index }
                    }
                }
                CarouselNextTrigger {}
            }
        }
    }
}
