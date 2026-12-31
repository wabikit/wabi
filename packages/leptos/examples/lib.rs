//! Runs the examples of the docs site.
use leptos::mount::mount_to;
use wasm_bindgen::prelude::*;

mod index;

/// A running example. JavaScript calls `unmount()` when the page goes away.
#[wasm_bindgen]
pub struct Running(Option<Box<dyn FnOnce()>>);

#[wasm_bindgen]
impl Running {
    pub fn unmount(&mut self) {
        if let Some(unmount) = self.0.take() {
            unmount();
        }
    }
}

/// Runs `examples/<id>.rs`, e.g. "dialog/basic", inside `el`.
#[wasm_bindgen]
pub fn run(el: web_sys::HtmlElement, id: &str) -> Result<Running, JsError> {
    let example = index::find(id).ok_or_else(|| JsError::new(&format!("[wabi] There is no example \"{id}\"")))?;
    let handle = mount_to(el, example);
    Ok(Running(Some(Box::new(move || drop(handle)))))
}
