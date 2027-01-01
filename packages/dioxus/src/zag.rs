use dioxus::{
    core::{Runtime, current_scope_id, queue_effect, use_drop},
    prelude::*,
};
use js_sys::{Object, Reflect};
use wasm_bindgen::prelude::*;

/// The machines only run in a browser; on the server there is no JavaScript to call.
const BROWSER: bool = cfg!(target_arch = "wasm32");

#[wasm_bindgen(module = "/js/bundle/core.js")]
extern "C" {
    #[derive(Clone)]
    type Machine;

    #[wasm_bindgen(constructor)]
    fn new(kind: &JsValue, emit: &Closure<dyn Fn(String, JsValue)>, parent: Option<Machine>) -> Machine;
    #[wasm_bindgen(method)]
    fn part(this: &Machine, el: &web_sys::Element, name: &str, props: &Object);
    #[wasm_bindgen(method)]
    fn update(this: &Machine, props: &Object);
    #[wasm_bindgen(method)]
    fn schedule(this: &Machine);
    #[wasm_bindgen(method)]
    fn stop(this: &Machine);
}

/// Props on their way to JavaScript. Empty on the server.
#[derive(Clone)]
pub(crate) struct Props(Option<Object>);

impl Props {
    pub fn new() -> Self {
        Self(BROWSER.then(Object::new))
    }
    /// `None` becomes `undefined`, as if the caller had not given it.
    pub fn set(self, key: &str, value: impl Into<JsValue>) -> Self {
        if let Some(object) = &self.0 {
            // Writing a plain object cannot fail.
            let _ = Reflect::set(object, &key.into(), &value.into());
        }
        self
    }
    /// The items are only read in the browser.
    pub fn set_list<T: Into<JsValue>>(self, key: &str, items: impl IntoIterator<Item = T>) -> Self {
        if !BROWSER {
            return self;
        }
        self.set(key, items.into_iter().map(Into::into).collect::<js_sys::Array>())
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
#[derive(Clone, Copy, PartialEq)]
pub(crate) struct Zag(CopyValue<Option<Running>>);

impl Zag {
    fn machine(&self) -> Option<Machine> {
        self.0.try_peek().ok()?.as_ref().map(|running| running.machine.clone())
    }
}

/// Every render gives the machine its `props`. `emit` receives the changes that the
/// machine makes to them.
pub(crate) fn use_zag(kind: fn() -> JsValue, parent: Option<Zag>, props: Props, mut emit: impl FnMut(&str, JsValue) + 'static) -> Zag {
    let emit = use_callback(move |(name, value): (String, JsValue)| emit(&name, value));
    let zag = use_hook(|| {
        if !BROWSER {
            return Zag(CopyValue::new(None));
        }
        // JavaScript calls from outside of Dioxus.
        let (runtime, scope) = (Runtime::current(), current_scope_id());
        let emit = Closure::new(move |name: String, value: JsValue| runtime.in_scope(scope, || emit.call((name, value))));
        let machine = Machine::new(&kind(), &emit, parent.and_then(|parent| parent.machine()));
        Zag(CopyValue::new(Some(Running { machine, _emit: emit })))
    });
    // Effects run once the elements are on the page.
    if let Some(props) = props.0 {
        queue_effect(move || {
            if let Some(machine) = zag.machine() {
                machine.update(&props);
            }
        });
    }
    let machine = zag.machine();
    use_drop(move || {
        if let Some(machine) = machine {
            machine.stop();
        }
    });
    zag
}

/// For `onmounted`: gives the element the behavior of a part.
pub(crate) fn use_part(zag: Zag, name: &'static str, props: Props) -> EventHandler<MountedEvent> {
    let mut element = use_hook(|| CopyValue::new(None::<web_sys::Element>));
    let register = move || {
        if let (Some(machine), Some(element), Some(props)) = (zag.machine(), &*element.peek(), &props.0) {
            machine.part(element, name, props);
        }
    };
    if BROWSER && element.peek().is_some() {
        queue_effect(register.clone());
    }
    let machine = zag.machine();
    use_drop(move || {
        if let Some(machine) = machine {
            machine.schedule();
        }
    });
    use_callback(move |event: MountedEvent| {
        element.set(element_of(&event));
        register();
    })
}

#[cfg(target_arch = "wasm32")]
fn element_of(event: &MountedEvent) -> Option<web_sys::Element> {
    dioxus_web::WebEventExt::try_as_web_event(&*event.data())
}
#[cfg(not(target_arch = "wasm32"))]
fn element_of(_: &MountedEvent) -> Option<web_sys::Element> {
    None
}

/// Keeps a property of an element that HTML has no attribute for.
pub(crate) fn use_property(name: &'static str, value: bool) -> EventHandler<MountedEvent> {
    let mut element = use_hook(|| CopyValue::new(None::<web_sys::Element>));
    let write = move || {
        if let Some(element) = &*element.peek() {
            // Writing a property of an element cannot fail.
            let _ = Reflect::set(element, &name.into(), &value.into());
        }
    };
    if BROWSER {
        queue_effect(write);
    }
    use_callback(move |event: MountedEvent| {
        element.set(element_of(&event));
        write();
    })
}

/// Reads what a machine emits.
pub(crate) fn strings(value: JsValue) -> Vec<String> {
    js_sys::Array::from(&value).iter().filter_map(|item| item.as_string()).collect()
}
pub(crate) fn numbers(value: JsValue) -> Vec<f64> {
    js_sys::Array::from(&value).iter().filter_map(|item| item.as_f64()).collect()
}
