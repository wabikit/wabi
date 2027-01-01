use dioxus::prelude::*;
use wabikit_dioxus::*;

use crate::entries;

#[component]
pub fn Pickers() -> Element {
    let countries = use_signal(|| {
        vec![
            SelectOption::new("co", "Colombia"),
            SelectOption::new("cr", "Costa Rica"),
            SelectOption::new("mx", "Mexico"),
            SelectOption::new("pe", "Peru").disabled(),
        ]
    });
    let country = use_signal(String::new);
    let day = use_signal(|| "2026-03-10".to_string());
    let trip = use_signal(|| vec!["2026-03-10".to_string(), "2026-03-12".to_string()]);
    let color = use_signal(|| "#ff0000".to_string());
    let files = use_signal(Vec::<web_sys::File>::new);
    let mut rejected = use_signal(String::new);
    let mut submitted = use_signal(String::new);
    let names = files.read().iter().map(web_sys::File::name).collect::<Vec<_>>();
    let model = format!(
        r#"{{"country":{:?},"day":{:?},"trip":{:?},"color":{:?},"files":{names:?},"rejected":{:?}}}"#,
        country(),
        day(),
        trip(),
        color(),
        rejected(),
    );
    rsx! {
        form {
            class: "grid gap-8",
            onsubmit: move |event| {
                event.prevent_default();
                submitted.set(entries(&event));
            },
            Combobox { value: country, items: countries, name: "country",
                ComboboxLabel { "Country" }
                ComboboxControl {
                    ComboboxInput {}
                    ComboboxTrigger {}
                }
                ComboboxContent {}
            }
            DatePicker { value: day, name: "day", aria_label: "Day", min: "2026-03-03" }
            DatePicker { value: trip, name: "trip", aria_label: "Trip", selection_mode: SelectionMode::Range }
            Calendar { name: "inline", value: "2026-05-05", class: "w-fit" }
            ColorPicker { value: color, name: "color",
                ColorPickerLabel { "Color" }
                ColorPickerControl {
                    ColorPickerTrigger {
                        ColorPickerValueSwatch {}
                        ColorPickerValueText {}
                    }
                }
                ColorPickerContent {
                    ColorPickerArea {}
                    ColorPickerChannelSlider { channel: ColorChannel::Hue }
                    ColorPickerChannelInput { aria_label: "Hex" }
                    ColorPickerSwatchGroup {
                        ColorPickerSwatch { value: "#ff0000" }
                        ColorPickerSwatch { value: "#00ff00" }
                    }
                }
            }
            FileUpload {
                files,
                name: "docs",
                max_files: 3,
                accept: "text/plain, image/png",
                on_reject: move |list: Vec<FileRejection>| {
                    let list = list.iter().map(|one| format!("{}:{}", one.file.name(), one.errors.join("+")));
                    rejected.set(list.collect::<Vec<_>>().join(","));
                },
                FileUploadDropzone { aria_label: "Files",
                    "Drop files here "
                    FileUploadTrigger { "Choose files" }
                }
                FileUploadList {}
            }
            Button { class: "w-fit", "Submit" }
        }
        output { "data-testid": "model", {model} }
        output { "data-testid": "submitted", {submitted} }
    }
}
