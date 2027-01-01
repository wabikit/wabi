use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let files = use_signal(Vec::<web_sys::File>::new);

    rsx! {
        FileUpload {
            files,
            name: "documents",
            max_files: 3,
            class: "max-w-md",
            FileUploadDropzone { aria_label: "Documents",
                "Drop up to 3 files here"
                FileUploadTrigger { "Choose files" }
            }
            FileUploadList {}
        }
    }
}
