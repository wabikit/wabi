use dioxus::prelude::*;

use super::Orientation;
use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_LEFT, CHEVRON_RIGHT, Icon},
    kinds,
    model::use_model,
    part::{context, parts},
    recipes::carousel,
    zag::{Props, use_part, use_zag},
};

context!(CarouselContext, "Carousel");

/// Give it an `aria_label`.
#[component]
pub fn Carousel(
    slide_count: u32, #[props(default = 1)] slides_per_page: u32, #[props(default = 1)] slides_per_move: u32,
    /// Goes from the last slide to the first.
    #[props(default)]
    r#loop: bool, #[props(default)] autoplay: bool,
    #[props(default)] orientation: Orientation, /// Counts from zero.
    #[props(default, into)]
    page: Model<u32>,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let page = use_model(page);
    let mut announcement = use_signal(String::new);
    let props = Props::new()
        .set("id", id)
        .set("slideCount", slide_count)
        .set("slidesPerPage", slides_per_page)
        .set("slidesPerMove", slides_per_move)
        .set("loop", r#loop)
        .set("autoplay", autoplay)
        .set("orientation", orientation.as_str())
        .set("page", page.get());
    let zag = use_zag(kinds::carousel, None, props, move |_, value| {
        let index = value.as_f64().unwrap_or_default() as u32;
        announcement.set(format!("Slide {} of {}", index + 1, slide_count.div_ceil(slides_per_page.max(1))));
        page.set(index);
    });
    use_context_provider(|| CarouselContext { zag });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! {
        div { onmounted, class: merge(carousel::ROOT, &class), ..attributes,
            {children}
            span { role: "status", "aria-atomic": "true", class: "sr-only", {announcement} }
        }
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
    index: u32, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(CarouselContext::expect().zag, "item", Props::new().set("index", index));
    rsx! { div { onmounted, class: merge(carousel::ITEM, &class), ..attributes, {children} } }
}
#[component]
pub fn CarouselIndicator(
    /// The page it goes to, from zero.
    index: u32,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(CarouselContext::expect().zag, "indicator", Props::new().set("index", index));
    rsx! { button { r#type: "button", onmounted, class: merge(carousel::INDICATOR, &class), ..attributes } }
}

macro_rules! arrow {
    ($name:ident, $part:literal, $recipe:ident, $icon:ident) => {
        /// An arrow, unless it has children.
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[props(default, into)]
            class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
        ) -> Element {
            let onmounted = use_part(CarouselContext::expect().zag, $part, Props::new());
            let content = children.unwrap_or_else(|| rsx! { Icon { path: $icon, class: "h-4 w-4" } });
            rsx! { button { r#type: "button", onmounted, class: merge(carousel::$recipe, &class), ..attributes, {content} } }
        }
    };
}
arrow!(CarouselPrevTrigger, "prev", PREV_TRIGGER, CHEVRON_LEFT);
arrow!(CarouselNextTrigger, "next", NEXT_TRIGGER, CHEVRON_RIGHT);
