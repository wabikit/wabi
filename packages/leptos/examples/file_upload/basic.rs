use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let files = RwSignal::new(Vec::<web_sys::File>::new());

    view! {
        <FileUpload files name="documents" max_files=3 class="max-w-md">
            <FileUploadDropzone aria_label="Documents">
                "Drop up to 3 files here" <FileUploadTrigger>"Choose files"</FileUploadTrigger>
            </FileUploadDropzone>
            <FileUploadList />
        </FileUpload>
    }
}
