use dioxus::prelude::*;

pub use crate::recipes::toast::{Appearance as ToastAppearance, ToasterPlacement};
use crate::{
    class::merge,
    kinds,
    recipes::toast,
    zag::{Props, Zag, use_part, use_zag},
};

const DEFAULT_TOASTER: &str = "wabi-toaster";

/// A notification. Show it with [`show_toast`].
#[derive(Clone, Debug, PartialEq)]
pub struct Toast {
    title: String,
    description: Option<String>,
    appearance: ToastAppearance,
    duration: u32,
    toaster: String,
}
impl Toast {
    pub fn new(title: impl Into<String>) -> Self {
        Self {
            title: title.into(),
            description: None,
            appearance: ToastAppearance::default(),
            duration: 5000,
            toaster: DEFAULT_TOASTER.into(),
        }
    }
    pub fn description(self, description: impl Into<String>) -> Self {
        Self { description: Some(description.into()), ..self }
    }
    pub fn appearance(self, appearance: ToastAppearance) -> Self {
        Self { appearance, ..self }
    }
    /// Milliseconds; 0 keeps it until someone dismisses it. The default is 5000.
    pub fn duration(self, duration: u32) -> Self {
        Self { duration, ..self }
    }
    /// The `id` of the Toaster to use, when there are several.
    pub fn toaster(self, toaster: impl Into<String>) -> Self {
        Self { toaster: toaster.into(), ..self }
    }
}
impl<T: Into<String>> From<T> for Toast {
    fn from(title: T) -> Self {
        Self::new(title)
    }
}

#[derive(Clone, PartialEq)]
struct Record {
    id: u32,
    toast: Toast,
    closing: bool,
}

#[derive(Default)]
struct Toasts {
    next: u32,
    list: Vec<Record>,
}

/// One list for the app, so any code can show a toast without a context.
static TOASTS: GlobalSignal<Toasts> = Signal::global(Toasts::default);

/// Dismisses the toast it came from.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct ToastHandle(u32);
impl ToastHandle {
    pub fn dismiss(&self) {
        if TOASTS.peek().list.iter().any(|record| record.id == self.0 && !record.closing) {
            TOASTS.write().list.iter_mut().filter(|record| record.id == self.0).for_each(|record| record.closing = true);
        }
    }
}

/// Shows a notification in the Toaster: `show_toast("Saved")`, or a [`Toast`] with
/// more options. Call it from an event, a task or an effect.
pub fn show_toast(toast: impl Into<Toast>) -> ToastHandle {
    let mut toasts = TOASTS.write();
    let id = toasts.next;
    toasts.next += 1;
    toasts.list.push(Record { id, toast: toast.into(), closing: false });
    ToastHandle(id)
}

/// Where the toasts appear. Put one near the root of the app.
#[component]
pub fn Toaster(
    #[props(default = DEFAULT_TOASTER.to_string(), into)] id: String,
    #[props(default = ToasterPlacement::TopRight)] placement: ToasterPlacement,
    /// How many show while nobody looks at them.
    #[props(default = 3)]
    visible_count: u32,
    /// Pixels between them.
    #[props(default = 14)]
    gap: u32,
    #[props(default = "Notifications".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let props = Props::new().set("placement", placement.as_str()).set("visibleCount", visible_count).set("gap", gap);
    let zag = use_zag(kinds::toaster, None, props, |name, id| {
        let Some(id) = id.as_f64() else { return };
        if name == "remove" {
            TOASTS.write().list.retain(|record| f64::from(record.id) != id);
        } else {
            ToastHandle(id as u32).dismiss();
        }
    });
    let onmounted = use_part(zag, "region", Props::new());
    let records: Vec<Record> = TOASTS.read().list.iter().filter(|record| record.toast.toaster == id).cloned().collect();
    rsx! {
        div {
            role: "region",
            id,
            aria_label,
            "aria-live": "polite",
            "aria-atomic": "false",
            onmounted,
            class: merge(&format!("{} {}", toast::TOASTER, placement.class()), &class),
            ..attributes,
            ol { class: "m-0 list-none p-0",
                for record in records {
                    Item { key: "{record.id}", zag, record }
                }
            }
        }
    }
}

#[component]
fn Item(zag: Zag, record: Record) -> Element {
    let Record { id, toast: Toast { title, description, appearance, duration, .. }, closing } = record;
    let onmounted = use_part(zag, "toast", Props::new().set("id", id).set("duration", duration).set("closing", closing));
    rsx! {
        li { onmounted, "data-state": "closed", class: format!("{} {}", toast::ROOT, appearance.class()),
            div { class: "flex items-start justify-between gap-3",
                div { class: "grid gap-1",
                    div { class: "text-sm font-semibold", {title} }
                    if let Some(description) = description {
                        div { class: "text-sm opacity-90", {description} }
                    }
                }
                button { r#type: "button", aria_label: "Dismiss", class: toast::CLOSE, onclick: move |_| ToastHandle(id).dismiss(), "×" }
            }
        }
    }
}
