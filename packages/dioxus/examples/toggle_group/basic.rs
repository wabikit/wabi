use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let align = use_signal(|| vec!["left".to_string()]);
    let styles = use_signal(|| vec!["bold".to_string()]);

    rsx! {
        div { class: "flex flex-wrap gap-6",
            ToggleGroup { value: align, name: "align", aria_label: "Alignment",
                ToggleGroupItem { value: "left", "Left" }
                ToggleGroupItem { value: "center", "Center" }
                ToggleGroupItem { value: "right", "Right" }
            }
            ToggleGroup { value: styles, multiple: true, aria_label: "Text style",
                ToggleGroupItem { value: "bold", "Bold" }
                ToggleGroupItem { value: "italic", "Italic" }
            }
        }
    }
}
