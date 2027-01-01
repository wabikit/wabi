//! Runs the examples of the docs site.
pub mod index;

#[cfg(target_arch = "wasm32")]
mod run {
    use dioxus::prelude::VirtualDom;
    use futures_util::future::{AbortHandle, abortable};
    use wasm_bindgen::prelude::*;

    /// A running example. JavaScript calls `unmount()` when the page goes away.
    #[wasm_bindgen]
    pub struct Running(AbortHandle);

    #[wasm_bindgen]
    impl Running {
        pub fn unmount(&self) {
            self.0.abort();
        }
    }

    /// Runs `examples/<id>.rs`, e.g. "dialog/basic", inside `el`.
    #[wasm_bindgen]
    pub fn run(el: web_sys::Element, id: &str) -> Result<Running, JsError> {
        let example = crate::index::find(id).ok_or_else(|| JsError::new(&format!("[wabi] There is no example \"{id}\"")))?;
        let app = dioxus_web::run(VirtualDom::new(example), dioxus_web::Config::new().rootelement(el));
        let (app, handle) = abortable(app);
        wasm_bindgen_futures::spawn_local(async move {
            // It only ends when aborted, which drops the example.
            let _ = app.await;
        });
        Ok(Running(handle))
    }
}
