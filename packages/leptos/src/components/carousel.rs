use leptos::{context::Provider, prelude::*};

use super::Orientation;
use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_LEFT, CHEVRON_RIGHT, Icon},
    kinds,
    part::{context, parts},
    recipes::carousel,
    zag::{Props, Zag, attach, optional},
};

context!(CarouselContext, "Carousel");

/// Give it an `attr:aria-label`.
#[component]
pub fn Carousel(
    #[prop(into)] slide_count: Signal<u32>, #[prop(default = 1.into(), into)] slides_per_page: Signal<u32>,
    #[prop(default = 1.into(), into)] slides_per_move: Signal<u32>,
    /// Goes from the last slide to the first.
    #[prop(optional)]
    r#loop: bool, #[prop(optional)] autoplay: bool,
    #[prop(optional)] orientation: Orientation, /// Counts from zero.
    #[prop(optional, into)]
    page: Model<u32>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let announcement = RwSignal::new(String::new());
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("slideCount", slide_count.get())
            .set("slidesPerPage", slides_per_page.get())
            .set("slidesPerMove", slides_per_move.get())
            .set("loop", r#loop)
            .set("autoplay", autoplay)
            .set("orientation", orientation.as_str())
            .set("page", page.get())
    };
    let zag = Zag::new(kinds::carousel, None, props, move |_, value| {
        let index = value.as_f64().unwrap_or_default() as u32;
        let pages = slide_count.get_untracked().div_ceil(slides_per_page.get_untracked().max(1));
        announcement.set(format!("Slide {} of {pages}", index + 1));
        page.set(index);
    });
    view! {
        <Provider value=CarouselContext { zag }>
            <div use:attach=zag.part("root") class=move || merge(carousel::ROOT, class)>
                {children()} <span role="status" aria-atomic="true" class="sr-only">{announcement}</span>
            </div>
        </Provider>
    }
}
parts! {
    CarouselItemGroup = div carousel::ITEM_GROUP, CarouselContext "itemGroup";
    CarouselControl = div carousel::CONTROL, CarouselContext "control";
    CarouselIndicatorGroup = div carousel::INDICATOR_GROUP, CarouselContext "indicatorGroup";
}
#[component]
pub fn CarouselItem(
    /// Its place, from zero.
    index: u32,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let CarouselContext { zag } = CarouselContext::expect();
    let props = move || Props::new().set("index", index);
    view! { <div use:attach=zag.part_with("item", props) class=move || merge(carousel::ITEM, class)>{children()}</div> }
}
#[component]
pub fn CarouselIndicator(
    /// The page it goes to, from zero.
    index: u32,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let CarouselContext { zag } = CarouselContext::expect();
    let props = move || Props::new().set("index", index);
    view! { <button type="button" use:attach=zag.part_with("indicator", props) class=move || merge(carousel::INDICATOR, class)></button> }
}

macro_rules! arrow {
    ($name:ident, $part:literal, $recipe:ident, $icon:ident) => {
        /// An arrow, unless it has children.
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[prop(optional, into)]
            class: MaybeProp<String>,
            #[prop(optional)] children: Option<Children>,
        ) -> impl IntoView {
            let CarouselContext { zag } = CarouselContext::expect();
            view! {
                <button type="button" use:attach=zag.part($part) class=move || merge(carousel::$recipe, class)>
                    {match children {
                        Some(children) => children(),
                        None => view! { <Icon path=$icon class="h-4 w-4" /> }.into_any(),
                    }}
                </button>
            }
        }
    };
}
arrow!(CarouselPrevTrigger, "prev", PREV_TRIGGER, CHEVRON_LEFT);
arrow!(CarouselNextTrigger, "next", NEXT_TRIGGER, CHEVRON_RIGHT);
