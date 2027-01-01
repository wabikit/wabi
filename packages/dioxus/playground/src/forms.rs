use dioxus::prelude::*;
use wabikit_dioxus::*;

use crate::entries;

#[component]
pub fn Forms() -> Element {
    let email = use_signal(String::new);
    let terms = use_signal(|| false);
    let wifi = use_signal(|| false);
    let plan = use_signal(|| "free".to_string());
    let volume = use_signal(|| 30.0);
    let range = use_signal(|| vec![20.0, 60.0]);
    let bold = use_signal(|| false);
    let align = use_signal(|| vec!["left".to_string()]);
    let mut locale = use_signal(|| "es-CO".to_string());
    let mut amount = use_signal(|| Some(1.5));
    let mut code = use_signal(String::new);
    let mut complete = use_signal(String::new);
    let stars = use_signal(|| 2.0);
    let tags = use_signal(|| vec!["vue".to_string()]);
    let mut submitted = use_signal(String::new);
    let number = amount().map_or("null".into(), |amount: f64| amount.to_string());
    let model = format!(
        r#"{{"email":{:?},"terms":{terms},"wifi":{wifi},"plan":{:?},"volume":{volume},"range":{:?},"bold":{bold},"align":{:?},"amount":{number},"code":{:?},"complete":{:?},"stars":{stars},"tags":{:?}}}"#,
        email(),
        plan(),
        range(),
        align(),
        code(),
        complete(),
        tags(),
    );
    rsx! {
        Form {
            onsubmit: move |event: FormEvent| {
                event.prevent_default();
                submitted.set(entries(&event));
            },
            FormField {
                FormLabel { r#for: "email", "Email" }
                Input { value: email, id: "email", name: "email", r#type: "email", placeholder: "you@example.com" }
                FormDescription { "We never share it." }
                FormMessage { text: if email() == "bad" { "Invalid email" } else { "" } }
            }
            Label { r#for: "bio", "Bio" }
            Textarea { invalid: true, id: "bio", name: "bio" }
            Checkbox { id: "terms", checked: terms, name: "terms", "Accept terms" }
            Checkbox { aria_label: "Some", indeterminate: true }
            Switch { checked: wifi, name: "wifi", "Wi-Fi" }
            RadioGroup { value: plan, name: "plan", aria_label: "Plan",
                RadioGroupItem { value: "free", "Free" }
                RadioGroupItem { value: "pro", "Pro" }
            }
            Slider { value: volume, name: "volume",
                SliderLabel { "Volume" }
                SliderControl { marks: vec![0.0.into(), SliderMark::new(50.0, "Half"), 100.0.into()],
                    SliderTrack {
                        SliderRange {}
                    }
                    SliderThumb {}
                }
            }
            Slider { value: range, name: "price",
                SliderLabel { "Price" }
                SliderControl {
                    SliderTrack {
                        SliderRange {}
                    }
                    SliderThumb { index: 0, aria_label: "Minimum" }
                    SliderThumb { index: 1, aria_label: "Maximum" }
                }
            }
            div { class: "flex gap-4",
                Toggle { pressed: bold, "Bold" }
                ToggleGroup { value: align, name: "align", aria_label: "Alignment",
                    ToggleGroupItem { value: "left", "Left" }
                    ToggleGroupItem { value: "right", "Right" }
                }
            }
            NumberInput {
                value: amount,
                name: "amount",
                aria_label: "Amount",
                format: NumberFormat::Currency,
                step: 0.5,
                min: 0.0,
            }
            NumberInput { value: 12.5, name: "weight", aria_label: "Weight", locale: locale() }
            Button { appearance: ButtonAppearance::Outline, r#type: "button", onclick: move |_| locale.set("en-US".into()), "English" }
            InputOtp { value: code, name: "code", length: 4, on_complete: move |code| complete.set(code) }
            RatingGroup { value: stars, name: "stars",
                RatingGroupLabel { "Stars" }
                RatingGroupControl {}
            }
            TagsInput { value: tags, name: "tags",
                TagsInputLabel { "Tags" }
                TagsInputControl {
                    TagsInputInput { placeholder: "Add a tag" }
                }
            }
            Button { "Submit" }
            Button {
                appearance: ButtonAppearance::Outline,
                r#type: "button",
                onclick: move |_| {
                    amount.set(Some(7.0));
                    code.set("12".into());
                },
                "Preset"
            }
            Collapsible {
                CollapsibleTrigger { "More fields" }
                CollapsibleContent { "Nothing else" }
            }
        }
        output { "data-testid": "model", {model} }
        output { "data-testid": "submitted", {submitted} }
    }
}
