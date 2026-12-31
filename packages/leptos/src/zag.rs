use std::sync::Arc;

use js_sys::{Object, Reflect};
use leptos::{prelude::*, tachys::renderer::types::Element};
use wasm_bindgen::prelude::*;

#[wasm_bindgen(module = "/js/bundle/core.js")]
extern "C" {
    #[derive(Clone)]
    type Machine;

    #[wasm_bindgen(constructor)]
    fn new(kind: &JsValue, emit: &Closure<dyn Fn(String, JsValue)>, parent: Option<Machine>) -> Machine;
    #[wasm_bindgen(method)]
    fn part(this: &Machine, el: &Element, name: &str, props: &Object);
    #[wasm_bindgen(method)]
    fn update(this: &Machine, props: &Object);
    #[wasm_bindgen(method)]
    fn schedule(this: &Machine);
    #[wasm_bindgen(method)]
    fn stop(this: &Machine);
}

/// Props on their way to JavaScript.
pub(crate) struct Props(Object);

impl Props {
    pub fn new() -> Self {
        Self(Object::new())
    }
    pub fn set(self, key: &str, value: impl Into<JsValue>) -> Self {
        // Writing a plain object cannot fail.
        let _ = Reflect::set(&self.0, &key.into(), &value.into());
        self
    }
}
impl From<Props> for JsValue {
    fn from(props: Props) -> Self {
        props.0.into()
    }
}

struct Running {
    machine: Machine,
    /// JavaScript calls it for as long as the machine lives.
    _emit: Closure<dyn Fn(String, JsValue)>,
}

/// A Zag.js machine and the elements it controls. It does nothing on the server.
#[derive(Clone, Copy)]
pub(crate) struct Zag(StoredValue<Option<Running>, LocalStorage>);

impl Zag {
    /// `props` is read again whenever a signal in it changes. `emit` receives the
    /// changes that the machine makes to them.
    pub fn new(
        kind: fn() -> JsValue, parent: Option<Zag>, props: impl Fn() -> Props + 'static, emit: impl Fn(&str, JsValue) + 'static,
    ) -> Self {
        if cfg!(feature = "ssr") {
            return Self(StoredValue::new_local(None));
        }
        let emit = Closure::new(move |name: String, value: JsValue| emit(&name, value));
        let parent = parent.and_then(|parent| parent.machine());
        let machine = Machine::new(&kind(), &emit, parent);
        let zag = Self(StoredValue::new_local(Some(Running { machine, _emit: emit })));
        // Effects run once the elements are on the page, parents first.
        Effect::new(move |_| {
            let props = props();
            if let Some(machine) = zag.machine() {
                machine.update(&props.0);
            }
        });
        on_cleanup(move || {
            if let Some(machine) = zag.machine() {
                machine.stop();
            }
        });
        zag
    }

    fn machine(&self) -> Option<Machine> {
        self.0.try_with_value(|running| running.as_ref().map(|running| running.machine.clone())).flatten()
    }

    /// For `use:attach`: gives the element the behavior of a part.
    pub fn part(self, name: &'static str) -> Attach {
        self.part_with(name, Props::new)
    }
    pub fn part_with(self, name: &'static str, props: impl Fn() -> Props + Send + Sync + 'static) -> Attach {
        Attach { zag: self, name, props: Arc::new(props) }
    }
}

#[derive(Clone)]
pub(crate) struct Attach {
    zag: Zag,
    name: &'static str,
    props: Arc<dyn Fn() -> Props + Send + Sync>,
}

/// Runs after the caller's listeners are on the element, so those go first.
pub(crate) fn attach(el: Element, Attach { zag, name, props }: Attach) {
    let register = move || {
        let props = props();
        if let Some(machine) = zag.machine() {
            machine.part(&el, name, &props.0);
        }
    };
    untrack(&register);
    // Again on the page, and whenever a signal in the props changes.
    Effect::new(move |_| register());
    on_cleanup(move || {
        if let Some(machine) = zag.machine() {
            machine.schedule();
        }
    });
}

/// `undefined` in JavaScript for a value the caller did not give.
pub(crate) fn optional(value: MaybeProp<String>) -> JsValue {
    value.get().map_or(JsValue::UNDEFINED, JsValue::from)
}

/// Reads what a machine emits.
pub(crate) fn strings(value: JsValue) -> Vec<String> {
    js_sys::Array::from(&value).iter().filter_map(|item| item.as_string()).collect()
}
pub(crate) fn numbers(value: JsValue) -> Vec<f64> {
    js_sys::Array::from(&value).iter().filter_map(|item| item.as_f64()).collect()
}
