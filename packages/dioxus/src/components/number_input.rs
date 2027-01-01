use dioxus::prelude::*;

pub use crate::recipes::number_input::Size as NumberInputSize;
use crate::{
    Model,
    class::merge,
    kinds,
    model::use_model,
    part::{hidden_field, options, use_first},
    recipes::{input_otp, number_input},
    zag::{Props, Zag, use_part, use_zag},
};

options! {
    NumberFormat { Decimal = "decimal", Currency = "currency", Percent = "percent" }
    /// What a one-time code is made of.
    OtpType { Numeric = "numeric", Alphanumeric = "alphanumeric", Alphabetic = "alphabetic" }
}

/// A number with buttons to change it; `None` when empty. `id`, `aria_label` and
/// `placeholder` go to the field.
#[component]
pub fn NumberInput(
    #[props(default, into)] value: Model<Option<f64>>, #[props(into)] min: Option<f64>, #[props(into)] max: Option<f64>,
    #[props(default = 1.0, into)] step: f64, /// Decimals to show.
    #[props(default)]
    precision: Option<u32>,
    #[props(default)] format: NumberFormat,
    /// For `NumberFormat::Currency`.
    #[props(default = "USD".to_string(), into)]
    currency: String,
    /// "en-US" when not given.
    #[props(into)]
    locale: Option<String>, #[props(default)] size: NumberInputSize,
    #[props(default)] allow_mouse_wheel: bool, #[props(default)] invalid: bool, #[props(default)] disabled: bool,
    /// Submits the number with a form.
    #[props(into)]
    name: Option<String>, #[props(into)] placeholder: Option<String>,
    #[props(into)] id: Option<String>, #[props(into)] aria_label: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let value = use_model(value);
    let number = value.get();
    let props = Props::new()
        .set("id", id)
        .set("value", number)
        .set("min", min)
        .set("max", max)
        .set("step", step)
        .set("precision", precision)
        .set("format", format.as_str())
        .set("currency", currency)
        .set("locale", locale)
        .set("allowMouseWheel", allow_mouse_wheel)
        .set("invalid", invalid)
        .set("disabled", disabled);
    let zag = use_zag(kinds::number_input, None, props, move |_, number| value.set(number.as_f64()));
    let root = use_part(zag, "root", Props::new());
    let control = use_part(zag, "control", Props::new());
    let decrement = use_part(zag, "decrement", Props::new());
    let input = use_part(zag, "input", Props::new().set("ariaLabel", aria_label.clone()).set("placeholder", placeholder));
    let increment = use_part(zag, "increment", Props::new());
    let button = format!(
        "{} h-full shrink-0 inline-flex items-center justify-center select-none text-lg leading-none text-muted-foreground transition-colors motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:bg-accent/80 disabled:pointer-events-none disabled:opacity-50",
        match size {
            NumberInputSize::Sm => "w-8",
            NumberInputSize::Md => "w-10",
            NumberInputSize::Lg => "w-11",
        }
    );
    let field = format!(
        "flex-1 w-full min-w-0 border-x border-input bg-transparent text-center px-2 {} placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed",
        if size == NumberInputSize::Lg { "text-base" } else { "text-sm" }
    );
    let text = number.map(|number| number.to_string()).unwrap_or_default();
    let first = use_first(text.clone());
    rsx! {
        div { onmounted: root, class: merge("inline-flex w-fit", &class), ..attributes,
            div { onmounted: control, class: format!("{} {}", number_input::ROOT, size.class()),
                button { r#type: "button", onmounted: decrement, class: button.clone(), "−" }
                input { onmounted: input, aria_label, initial_value: first, class: field }
                button { r#type: "button", onmounted: increment, class: button, "+" }
            }
            // The visible field holds formatted text ($1,200); submit the number.
            {hidden_field(name, text, disabled)}
        }
    }
}

/// A one-time code, one field per character.
#[component]
pub fn InputOtp(
    #[props(default, into)] value: Model<String>, #[props(default = 6)] length: u32, #[props(default)] r#type: OtpType,
    /// Hides what is typed.
    #[props(default)]
    mask: bool,
    /// Lets the phone offer the code it received.
    #[props(default = true)]
    otp: bool,
    #[props(default = "○".to_string(), into)] placeholder: String, #[props(default)] invalid: bool, #[props(default)] required: bool,
    #[props(default)] disabled: bool, /// Submits it with a form.
    #[props(into)]
    name: Option<String>,
    /// Receives the code once every field is filled.
    #[props(default)]
    on_complete: EventHandler<String>,
    #[props(into)] id: Option<String>, #[props(default = "One-time passcode".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let value = use_model(value);
    let props = Props::new()
        .set("id", id)
        .set("value", value.get())
        .set("length", length)
        .set("type", r#type.as_str())
        .set("mask", mask)
        .set("otp", otp)
        .set("placeholder", &*placeholder)
        .set("invalid", invalid)
        .set("required", required)
        .set("disabled", disabled);
    let zag = use_zag(kinds::pin_input, None, props, move |name, code| {
        let code = code.as_string().unwrap_or_default();
        if name == "value" { value.set(code) } else { on_complete.call(code) }
    });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! {
        div { role: "group", aria_label, onmounted, class: merge(input_otp::ROOT, &class), ..attributes,
            for index in 0..length {
                OtpSlot { key: "{index}", zag, index, placeholder: placeholder.clone() }
            }
            {hidden_field(name, value.get(), disabled)}
        }
    }
}
#[component]
fn OtpSlot(zag: Zag, index: u32, placeholder: String) -> Element {
    let onmounted = use_part(zag, "input", Props::new().set("index", index));
    rsx! { input { onmounted, placeholder, class: input_otp::SLOT } }
}
