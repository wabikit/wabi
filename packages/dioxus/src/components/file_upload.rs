use dioxus::{core::use_drop, prelude::*};
use js_sys::{Array, Reflect};
use wasm_bindgen::{JsCast, JsValue};
use web_sys::{File, Url};

use crate::{
    Model,
    class::merge,
    kinds,
    model::{Bound, use_model},
    part::{expect, parts, use_first},
    recipes::file_upload,
    zag::{Props, Zag, strings, use_part, use_zag},
};

/// A file that did not meet the limits, and why: "TOO_MANY_FILES",
/// "FILE_INVALID_TYPE", "FILE_TOO_LARGE"...
#[derive(Clone, Debug, PartialEq)]
pub struct FileRejection {
    pub file: File,
    pub errors: Vec<String>,
}

#[derive(Clone, Copy)]
struct FileContext {
    zag: Zag,
    files: Bound<Vec<File>>,
}
impl FileContext {
    fn expect() -> Self {
        expect("FileUpload")
    }
}

#[component]
pub fn FileUpload(
    /// The chosen files, as `web_sys::File`.
    #[props(default, into)]
    files: Model<Vec<File>>,
    /// MIME types or extensions, separated by commas.
    #[props(into)]
    accept: Option<String>, #[props(default = 1)] max_files: u32,
    /// Bytes.
    #[props(into)]
    max_size: Option<f64>, #[props(default)] on_reject: EventHandler<Vec<FileRejection>>,
    /// Submits them with a form, as `name[]` when there can be several.
    #[props(into)]
    name: Option<String>,
    #[props(default)] disabled: bool, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let files = use_model(files);
    let name = name.map(|name| if max_files > 1 && !name.ends_with("[]") { format!("{name}[]") } else { name });
    let props = Props::new()
        .set("id", id)
        .set_list("files", files.get())
        .set("maxFiles", max_files)
        .set("maxSize", max_size)
        .set("name", name.clone())
        .set("disabled", disabled);
    let props = match accept {
        Some(accept) => props.set_list("accept", accept.split(',').map(str::trim)),
        None => props,
    };
    let zag = use_zag(kinds::file_upload, None, props, move |name, event| {
        let list = Array::from(&event).into_iter();
        if name == "files" {
            return files.set(list.map(JsCast::unchecked_into).collect());
        }
        let read = |item: &JsValue, key: &str| Reflect::get(item, &key.into()).unwrap_or_default();
        let rejection =
            |item: JsValue| FileRejection { file: read(&item, "file").unchecked_into(), errors: strings(read(&item, "errors")) };
        on_reject.call(list.map(rejection).collect());
    });
    use_context_provider(|| FileContext { zag, files });
    let root = use_part(zag, "root", Props::new());
    let input = use_part(zag, "hiddenInput", Props::new());
    rsx! {
        div { onmounted: root, class: merge(file_upload::ROOT, &class), ..attributes,
            input { r#type: "file", onmounted: input, name, style: super::checkbox::HIDDEN }
            {children}
        }
    }
}
parts! {
    FileUploadTrigger = button file_upload::TRIGGER, FileContext "trigger";
}
/// Takes dropped files, and opens the file dialog on click. It is itself a button
/// unless it holds a FileUploadTrigger.
#[component]
pub fn FileUploadDropzone(
    #[props(into)] aria_label: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(FileContext::expect().zag, "dropzone", Props::new().set("ariaLabel", aria_label));
    rsx! { div { onmounted, class: merge(file_upload::DROPZONE, &class), ..attributes, {children} } }
}

fn human_size(mut bytes: f64) -> String {
    let mut units = ["B", "KB", "MB", "GB"].into_iter();
    let mut unit = units.next().unwrap_or_default();
    for next in units {
        if bytes < 1024.0 {
            break;
        }
        bytes /= 1024.0;
        unit = next;
    }
    format!("{bytes:.*} {unit}", usize::from(bytes < 10.0 && unit != "B"))
}

/// The chosen files, each with a button to remove it.
#[component]
pub fn FileUploadList(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let FileContext { zag, files } = FileContext::expect();
    rsx! {
        ul { "aria-live": "polite", class: merge(file_upload::LIST, &class), ..attributes,
            for file in files.get() {
                FileItem { key: "{file.name()}:{file.size()}:{file.last_modified()}", zag, file }
            }
        }
    }
}
#[component]
fn FileItem(zag: Zag, file: File) -> Element {
    let image = use_first(file.type_().starts_with("image/").then(|| Url::create_object_url_with_blob(&file).ok()).flatten());
    let url = image.clone();
    use_drop(move || {
        if let Some(url) = url {
            // It only fails for something that is not a URL.
            let _ = Url::revoke_object_url(&url);
        }
    });
    let (name, size) = (file.name(), human_size(file.size()));
    let onmounted = use_part(zag, "remove", Props::new().set("file", file));
    rsx! {
        li { class: file_upload::ITEM,
            if let Some(src) = image {
                img { src, alt: "", class: "h-10 w-10 rounded object-cover" }
            }
            div { class: "flex-1 min-w-0",
                p { class: "truncate font-medium", {name.clone()} }
                p { class: "text-xs text-muted-foreground", {size} }
            }
            button { r#type: "button", onmounted, aria_label: "Remove {name}", class: file_upload::ITEM_DELETE, "✕" }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::human_size;

    #[test]
    fn sizes_read_like_a_person_would_write_them() {
        let sizes = [(1.0, "1 B"), (1023.0, "1023 B"), (2048.0, "2.0 KB"), (20480.0, "20 KB"), (5.5 * 1024.0 * 1024.0, "5.5 MB")];
        for (bytes, text) in sizes {
            assert_eq!(human_size(bytes), text);
        }
    }
}
