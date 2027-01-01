use dioxus::prelude::*;

use crate::{
    Model,
    class::merge,
    kinds,
    model::use_model,
    part::{expect, hidden_field, options, parts, use_anchored},
    recipes::color_picker,
    zag::{Props, Zag, use_part, use_zag},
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
    #[props(default = Model::from("#000000"), into)] value: Model<String>, #[props(default)] format: ColorFormat,
    /// Bind it to open or close from your code.
    #[props(default, into)]
    open: Model<bool>,
    /// Moves the content to the end of the app.
    #[props(default = true)]
    portal: bool,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let (value, open) = (use_model(value), use_model(open));
    let mut text = use_signal(|| value.peek());
    let props = Props::new()
        .set("id", id)
        .set("value", value.get())
        .set("format", format.as_str())
        .set("open", open.get())
        .set("portal", portal)
        .set("disabled", disabled);
    let zag = use_zag(kinds::color_picker, None, props, move |name, event| match name {
        "open" => open.set(event.is_truthy()),
        "text" => text.set(event.as_string().unwrap_or_default()),
        _ => value.set(event.as_string().unwrap_or_default()),
    });
    use_context_provider(|| ColorContext { zag, text });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { div { onmounted, class: merge(color_picker::ROOT, &class), ..attributes, {children} {hidden_field(name, text(), disabled)} } }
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
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let ColorContext { text, .. } = ColorContext::expect();
    rsx! { span { "aria-hidden": "true", background: text(), class: merge(color_picker::VALUE_SWATCH, &class), ..attributes } }
}
#[component]
pub fn ColorPickerValueText(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let ColorContext { zag, text } = ColorContext::expect();
    let onmounted = use_part(zag, "valueText", Props::new());
    rsx! { span { onmounted, class: merge(color_picker::VALUE_TEXT, &class), ..attributes, {text} } }
}
#[component]
pub fn ColorPickerContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let ColorContext { zag, .. } = ColorContext::expect();
    let onmounted = use_part(zag, "content", Props::new());
    let content = rsx! {
        div {
            onmounted,
            "data-state": "closed",
            inert: true,
            hidden: true,
            class: merge(color_picker::CONTENT, &class),
            ..attributes,
            {children}
        }
    };
    use_anchored(zag, color_picker::POSITIONER, content)
}
/// Picks two channels at once.
#[component]
pub fn ColorPickerArea(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let ColorContext { zag, .. } = ColorContext::expect();
    let area = use_part(zag, "area", Props::new());
    let background = use_part(zag, "areaBackground", Props::new());
    let thumb = use_part(zag, "areaThumb", Props::new());
    rsx! {
        div { onmounted: area, class: merge(color_picker::AREA, &class), ..attributes,
            div { onmounted: background, class: color_picker::AREA_BACKGROUND }
            // Zag already centers the thumb with an inline transform.
            div { onmounted: thumb, class: merge(color_picker::AREA_THUMB, "translate-none") }
        }
    }
}
#[component]
pub fn ColorPickerChannelSlider(
    channel: ColorChannel, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let ColorContext { zag, .. } = ColorContext::expect();
    let props = Props::new().set("channel", channel.as_str());
    let slider = use_part(zag, "channelSlider", props.clone());
    let track = use_part(zag, "channelTrack", props.clone());
    let thumb = use_part(zag, "channelThumb", props);
    rsx! {
        div { onmounted: slider, class: merge(color_picker::CHANNEL_SLIDER, &class), ..attributes,
            // Zag sets position: relative inline, which cancels inset-0.
            div { onmounted: track, class: merge(color_picker::SLIDER_TRACK, "h-full w-full") }
            div { onmounted: thumb, class: color_picker::SLIDER_THUMB }
        }
    }
}
/// Give it an `aria_label`.
#[component]
pub fn ColorPickerChannelInput(
    #[props(default = ColorChannel::Hex)] channel: ColorChannel,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(ColorContext::expect().zag, "channelInput", Props::new().set("channel", channel.as_str()));
    rsx! { input { onmounted, class: merge(color_picker::CHANNEL_INPUT, &class), ..attributes } }
}
/// Picks a fixed color.
#[component]
pub fn ColorPickerSwatch(
    #[props(into)] value: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let ColorContext { zag, .. } = ColorContext::expect();
    let props = Props::new().set("value", value);
    let trigger = use_part(zag, "swatchTrigger", props.clone());
    let swatch = use_part(zag, "swatch", props.clone());
    let indicator = use_part(zag, "swatchIndicator", props);
    rsx! {
        button { r#type: "button", onmounted: trigger, class: merge(color_picker::SWATCH, &class), ..attributes,
            div { onmounted: swatch, class: "h-full w-full rounded" }
            div { onmounted: indicator, class: color_picker::SWATCH_INDICATOR, "✓" }
        }
    }
}
