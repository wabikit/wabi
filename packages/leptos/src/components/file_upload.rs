use js_sys::{Array, Reflect};
use leptos::{context::Provider, prelude::*};
use wasm_bindgen::{JsCast, JsValue};
use web_sys::{File, Url};

use super::slider::array;
use crate::{
    Model,
    class::merge,
    kinds,
    part::{expect, parts},
    recipes::file_upload,
    zag::{Props, Zag, attach, optional, strings},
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
    files: Model<Vec<File>>,
}
impl FileContext {
    fn expect() -> Self {
        expect("FileUpload")
    }
}

#[component]
pub fn FileUpload(
    #[prop(optional, into)] files: Model<Vec<File>>,
    /// MIME types or extensions, separated by commas.
    #[prop(optional, into)]
    accept: MaybeProp<String>,
    #[prop(default = 1)] max_files: u32, /// Bytes.
    #[prop(optional, into)]
    max_size: Option<f64>,
    #[prop(optional, into)] on_reject: Option<Callback<Vec<FileRejection>>>,
    /// Submits them with a form, as `name[]` when there can be several.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let field = move || name.get().map(|name| if max_files > 1 && !name.ends_with("[]") { format!("{name}[]") } else { name });
    let props = move || {
        let accept = accept.get().map(|accept| array(accept.split(',').map(str::trim)));
        Props::new()
            .set("id", optional(id))
            .set("files", array(files.get()))
            .set("accept", accept.map_or(JsValue::UNDEFINED, JsValue::from))
            .set("maxFiles", max_files)
            .set("maxSize", max_size.map_or(JsValue::UNDEFINED, JsValue::from))
            .set("name", field().map_or(JsValue::UNDEFINED, JsValue::from))
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::file_upload, None, props, move |name, event| {
        let list = Array::from(&event).into_iter();
        if name == "files" {
            files.set(list.map(JsCast::unchecked_into).collect());
        } else if let Some(on_reject) = on_reject {
            let read = |item: &JsValue, key: &str| Reflect::get(item, &key.into()).unwrap_or_default();
            let rejection =
                |item: JsValue| FileRejection { file: read(&item, "file").unchecked_into(), errors: strings(read(&item, "errors")) };
            on_reject.run(list.map(rejection).collect());
        }
    });
    view! {
        <Provider value=FileContext { zag, files }>
            <div use:attach=zag.part("root") class=move || merge(file_upload::ROOT, class)>
                <input type="file" use:attach=zag.part("hiddenInput") name=field style=super::checkbox::HIDDEN />
                {children()}
            </div>
        </Provider>
    }
}
parts! {
    FileUploadTrigger = button file_upload::TRIGGER, FileContext "trigger";
}
/// Takes dropped files, and opens the file dialog on click. It is itself a button
/// unless it holds a FileUploadTrigger.
#[component]
pub fn FileUploadDropzone(
    #[prop(optional, into)] aria_label: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let FileContext { zag, .. } = FileContext::expect();
    let props = move || Props::new().set("ariaLabel", optional(aria_label));
    view! { <div use:attach=zag.part_with("dropzone", props) class=move || merge(file_upload::DROPZONE, class)>{children()}</div> }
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
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let FileContext { zag, files } = FileContext::expect();
    let key = |file: &File| (file.name(), file.size() as u64, file.last_modified() as i64);
    let item = move |file: File| {
        let image = file.type_().starts_with("image/").then(|| Url::create_object_url_with_blob(&file).ok()).flatten();
        let url = image.clone();
        on_cleanup(move || {
            if let Some(url) = url {
                // It only fails for something that is not a URL.
                let _ = Url::revoke_object_url(&url);
            }
        });
        let (name, size) = (file.name(), human_size(file.size()));
        let label = format!("Remove {name}");
        let props = move || Props::new().set("file", file.clone());
        view! {
            <li class=file_upload::ITEM>
                {image.map(|url| view! { <img src=url alt="" class="h-10 w-10 rounded object-cover" /> })}
                <div class="flex-1 min-w-0">
                    <p class="truncate font-medium">{name}</p>
                    <p class="text-xs text-muted-foreground">{size}</p>
                </div>
                <button type="button" use:attach=zag.part_with("remove", props) aria-label=label class=file_upload::ITEM_DELETE>
                    "✕"
                </button>
            </li>
        }
    };
    view! {
        <ul aria-live="polite" class=move || merge(file_upload::LIST, class)>
            <For each=move || files.get() key=key children=item />
        </ul>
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
