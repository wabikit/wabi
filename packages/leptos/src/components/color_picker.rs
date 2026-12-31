use leptos::{context::Provider, prelude::*};

use crate::{
    Model,
    class::merge,
    floating::{Floating, anchored},
    kinds,
    part::{expect, hidden_field, options, parts},
    recipes::color_picker,
    zag::{Props, Zag, attach, optional},
};

options! {
    /// How ColorPicker writes the color.
    ColorFormat { Rgba = "rgba", Hsla = "hsla", Hsba = "hsba" }
    /// `Hex` is only for ColorPickerChannelInput.
    ColorChannel {
        Hue = "hue", Saturation = "saturation", Brightness = "brightness", Lightness = "lightness", Red = "red", Green = "green",
        Blue = "blue", Alpha = "alpha", Hex = "hex"
    }
}

#[derive(Clone, Copy)]
struct ColorContext {
    zag: Zag,
    text: Signal<String>,
}
impl ColorContext {
    fn expect() -> Self {
        expect("ColorPicker")
    }
}

/// `value` is any CSS color; it is written back in `format`.
#[component]
pub fn ColorPicker(
    #[prop(default = "#000000".into(), into)] value: Model<String>, #[prop(optional)] format: ColorFormat,
    /// Bind it to open or close from your code.
    #[prop(optional, into)]
    open: Model<bool>,
    /// Moves the content under `<body>`.
    #[prop(default = true)]
    portal: bool,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let text = RwSignal::new(value.get_untracked());
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", value.get())
            .set("format", format.as_str())
            .set("open", open.get())
            .set("portal", portal)
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::color_picker, None, props, move |name, event| match name {
        "open" => open.set(event.is_truthy()),
        "text" => _ = text.try_set(event.as_string().unwrap_or_default()),
        _ => value.set(event.as_string().unwrap_or_default()),
    });
    view! {
        <Provider value=ColorContext { zag, text: text.into() }>
            <div use:attach=zag.part("root") class=move || merge(color_picker::ROOT, class)>
                {children()} {hidden_field(name, move || text.get(), disabled)}
            </div>
        </Provider>
    }
}
parts! {
    ColorPickerLabel = label color_picker::LABEL, ColorContext "label";
    ColorPickerControl = div color_picker::CONTROL, ColorContext "control";
    ColorPickerTrigger = button color_picker::TRIGGER, ColorContext "trigger";
    ColorPickerSwatchGroup = div color_picker::SWATCH_GROUP, ColorContext "swatchGroup";
}
#[component]
pub fn ColorPickerValueSwatch(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ColorContext { text, .. } = ColorContext::expect();
    view! {
        <span aria-hidden="true" style:background=move || text.get() class=move || merge(color_picker::VALUE_SWATCH, class)></span>
    }
}
#[component]
pub fn ColorPickerValueText(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ColorContext { zag, text } = ColorContext::expect();
    view! { <span use:attach=zag.part("valueText") class=move || merge(color_picker::VALUE_TEXT, class)>{text}</span> }
}
#[component]
pub fn ColorPickerContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let ColorContext { zag, .. } = ColorContext::expect();
    let content = view! {
        <div use:attach=zag.part("content") data-state="closed" inert hidden class=move || merge(color_picker::CONTENT, class)>
            {children()}
        </div>
    };
    Floating::new(content, move |content| anchored(zag, color_picker::POSITIONER, content))
}
/// Picks two channels at once.
#[component]
pub fn ColorPickerArea(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ColorContext { zag, .. } = ColorContext::expect();
    // Zag already centers the thumb with an inline transform.
    let thumb = merge(color_picker::AREA_THUMB, "translate-none".into());
    view! {
        <div use:attach=zag.part("area") class=move || merge(color_picker::AREA, class)>
            <div use:attach=zag.part("areaBackground") class=color_picker::AREA_BACKGROUND></div>
            <div use:attach=zag.part("areaThumb") class=thumb></div>
        </div>
    }
}
#[component]
pub fn ColorPickerChannelSlider(
    channel: ColorChannel, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ColorContext { zag, .. } = ColorContext::expect();
    let part = move |name| zag.part_with(name, move || Props::new().set("channel", channel.as_str()));
    // Zag sets position: relative inline, which cancels inset-0.
    let track = merge(color_picker::SLIDER_TRACK, "h-full w-full".into());
    view! {
        <div use:attach=part("channelSlider") class=move || merge(color_picker::CHANNEL_SLIDER, class)>
            <div use:attach=part("channelTrack") class=track></div>
            <div use:attach=part("channelThumb") class=color_picker::SLIDER_THUMB></div>
        </div>
    }
}
/// Give it an `attr:aria-label`.
#[component]
pub fn ColorPickerChannelInput(
    #[prop(default = ColorChannel::Hex)] channel: ColorChannel,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ColorContext { zag, .. } = ColorContext::expect();
    let props = move || Props::new().set("channel", channel.as_str());
    view! { <input use:attach=zag.part_with("channelInput", props) class=move || merge(color_picker::CHANNEL_INPUT, class) /> }
}
/// Picks a fixed color.
#[component]
pub fn ColorPickerSwatch(
    #[prop(into)] value: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let ColorContext { zag, .. } = ColorContext::expect();
    let part = move |name| {
        let value = value.clone();
        zag.part_with(name, move || Props::new().set("value", &*value))
    };
    view! {
        <button type="button" use:attach=part("swatchTrigger") class=move || merge(color_picker::SWATCH, class)>
            <div use:attach=part("swatch") class="h-full w-full rounded"></div>
            <div use:attach=part("swatchIndicator") class=color_picker::SWATCH_INDICATOR>"✓"</div>
        </button>
    }
}
