use leptos::prelude::*;
use wasm_bindgen::JsValue;

pub use crate::recipes::number_input::Size as NumberInputSize;
use crate::{
    Model,
    class::merge,
    kinds,
    part::{hidden_field, options},
    recipes::{input_otp, number_input},
    zag::{Props, Zag, attach, optional},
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
    #[prop(optional, into)] value: Model<Option<f64>>, #[prop(optional, into)] min: MaybeProp<f64>,
    #[prop(optional, into)] max: MaybeProp<f64>, #[prop(default = 1.0.into(), into)] step: Signal<f64>,
    /// Decimals to show.
    #[prop(optional, into)]
    precision: MaybeProp<u32>, #[prop(optional)] format: NumberFormat,
    /// For `NumberFormat::Currency`.
    #[prop(default = "USD".into(), into)]
    currency: Signal<String>,
    /// "en-US" when not given.
    #[prop(optional, into)]
    locale: MaybeProp<String>, #[prop(optional)] size: NumberInputSize,
    #[prop(optional)] allow_mouse_wheel: bool, #[prop(optional, into)] invalid: Signal<bool>,
    #[prop(optional, into)] disabled: Signal<bool>,
    /// Submits the number with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] placeholder: MaybeProp<String>, #[prop(optional, into)] id: MaybeProp<String>,
    #[prop(optional, into)] aria_label: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let number = |value: Option<f64>| value.map_or(JsValue::UNDEFINED, JsValue::from);
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", number(value.get()))
            .set("min", number(min.get()))
            .set("max", number(max.get()))
            .set("step", step.get())
            .set("precision", number(precision.get().map(f64::from)))
            .set("format", format.as_str())
            .set("currency", currency.get())
            .set("locale", optional(locale))
            .set("allowMouseWheel", allow_mouse_wheel)
            .set("invalid", invalid.get())
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::number_input, None, props, move |_, number| value.set(number.as_f64()));
    let input = move || Props::new().set("ariaLabel", optional(aria_label)).set("placeholder", optional(placeholder));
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
    let text = move || value.get().map(|value| value.to_string()).unwrap_or_default();
    view! {
        <div use:attach=zag.part("root") class=move || merge("inline-flex w-fit", class)>
            <div use:attach=zag.part("control") class=format!("{} {}", number_input::ROOT, size.class())>
                <button type="button" use:attach=zag.part("decrement") class=button.clone()>"−"</button>
                <input use:attach=zag.part_with("input", input) value=untrack(text) class=field />
                <button type="button" use:attach=zag.part("increment") class=button>"+"</button>
            </div>
            // The visible field holds formatted text ("$1,200"); submit the number.
            {hidden_field(name, text, disabled)}
        </div>
    }
}

/// A one-time code, one field per character.
#[component]
pub fn InputOtp(
    #[prop(optional, into)] value: Model<String>, #[prop(default = 6)] length: u32, #[prop(optional)] r#type: OtpType,
    /// Hides what is typed.
    #[prop(optional)]
    mask: bool,
    /// Lets the phone offer the code it received.
    #[prop(default = true)]
    otp: bool,
    #[prop(default = "○".into(), into)] placeholder: String, #[prop(optional, into)] invalid: Signal<bool>,
    #[prop(optional, into)] required: Signal<bool>, #[prop(optional, into)] disabled: Signal<bool>,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    /// Receives the code once every field is filled.
    #[prop(optional, into)]
    on_complete: Option<Callback<String>>,
    #[prop(optional, into)] id: MaybeProp<String>, #[prop(default = "One-time passcode".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let hint = placeholder.clone();
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", value.get())
            .set("length", length)
            .set("type", r#type.as_str())
            .set("mask", mask)
            .set("otp", otp)
            .set("placeholder", &*hint)
            .set("invalid", invalid.get())
            .set("required", required.get())
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::pin_input, None, props, move |name, code| {
        let code = code.as_string().unwrap_or_default();
        match (name, on_complete) {
            ("value", _) => value.set(code),
            (_, Some(on_complete)) => on_complete.run(code),
            _ => {}
        }
    });
    let slots = (0..length).map(|index| {
        let props = move || Props::new().set("index", index);
        view! { <input use:attach=zag.part_with("input", props) placeholder=placeholder.clone() class=input_otp::SLOT /> }
    });
    view! {
        <div role="group" aria-label=aria_label use:attach=zag.part("root") class=move || merge(input_otp::ROOT, class)>
            {slots.collect_view()} {hidden_field(name, move || value.get(), disabled)}
        </div>
    }
}
