use std::sync::LazyLock;

use leptos::prelude::*;

pub use crate::recipes::toast::{Appearance as ToastAppearance, ToasterPlacement};
use crate::{
    class::merge,
    kinds,
    recipes::toast,
    zag::{Props, Zag, attach},
};

const DEFAULT_TOASTER: &str = "wabi-toaster";

/// A notification. Show it with [`show_toast`].
#[derive(Clone, Debug)]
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

#[derive(Clone)]
struct Record {
    id: u32,
    toast: Toast,
    closing: ArcRwSignal<bool>,
}

/// One list for the page, so any code can show a toast without a context.
static TOASTS: LazyLock<ArcRwSignal<Vec<Record>>> = LazyLock::new(|| ArcRwSignal::new(Vec::new()));

/// Dismisses the toast it came from.
#[derive(Clone)]
pub struct ToastHandle(ArcRwSignal<bool>);
impl ToastHandle {
    pub fn dismiss(&self) {
        self.0.set(true);
    }
}

/// Shows a notification in the Toaster: `show_toast("Saved")`, or a [`Toast`] with
/// more options. It does nothing on the server.
pub fn show_toast(toast: impl Into<Toast>) -> ToastHandle {
    let closing = ArcRwSignal::new(false);
    // The server would share the list between everyone's requests.
    if !cfg!(feature = "ssr") {
        TOASTS.update(|toasts| {
            let id = toasts.last().map_or(0, |last| last.id + 1);
            toasts.push(Record { id, toast: toast.into(), closing: closing.clone() });
        });
    }
    ToastHandle(closing)
}

/// Where the toasts appear. Put one near the root of the app.
#[component]
pub fn Toaster(
    #[prop(default = DEFAULT_TOASTER.into(), into)] id: String,
    #[prop(default = ToasterPlacement::TopRight, into)] placement: ToasterPlacement,
    /// How many show while nobody looks at them.
    #[prop(default = 3)]
    visible_count: u32,
    /// Pixels between them.
    #[prop(default = 14)]
    gap: u32, #[prop(default = "Notifications".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let own = id.clone();
    let records = move || TOASTS.get().into_iter().filter(|record| record.toast.toaster == own).collect::<Vec<_>>();
    let props = move || Props::new().set("placement", placement.as_str()).set("visibleCount", visible_count).set("gap", gap);
    let zag = Zag::new(kinds::toaster, None, props, |name, id| {
        let Some(id) = id.as_f64() else { return };
        if name == "remove" {
            TOASTS.update(|toasts| toasts.retain(|record| f64::from(record.id) != id));
        } else if let Some(record) = TOASTS.get_untracked().iter().find(|record| f64::from(record.id) == id) {
            record.closing.set(true);
        }
    });
    let item = move |Record { id, toast, closing }: Record| {
        let Toast { title, description, appearance, duration, .. } = toast;
        let dismiss = closing.clone();
        let props = move || Props::new().set("id", id).set("duration", duration).set("closing", closing.get());
        view! {
            <li use:attach=zag.part_with("toast", props) data-state="closed" class=format!("{} {}", toast::ROOT, appearance.class())>
                <div class="flex items-start justify-between gap-3">
                    <div class="grid gap-1">
                        <div class="text-sm font-semibold">{title}</div>
                        {description.map(|description| view! { <div class="text-sm opacity-90">{description}</div> })}
                    </div>
                    <button type="button" aria-label="Dismiss" class=toast::CLOSE on:click=move |_| dismiss.set(true)>
                        "×"
                    </button>
                </div>
            </li>
        }
    };
    let recipe = format!("{} {}", toast::TOASTER, placement.class());
    view! {
        <div
            role="region"
            id=id
            aria-label=aria_label
            aria-live="polite"
            aria-atomic="false"
            use:attach=zag.part("region")
            class=move || merge(&recipe, class)
        >
            <ol class="m-0 list-none p-0">
                <For each=records key=|record| record.id children=item />
            </ol>
        </div>
    }
}
