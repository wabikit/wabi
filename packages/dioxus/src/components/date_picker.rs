use dioxus::prelude::*;

use crate::{
    Model, OneOrMany,
    class::merge,
    icon::{CALENDAR, Icon},
    kinds,
    model::{use_model, use_one_or_many},
    part::{hidden_fields, options, use_anchored},
    recipes::date_picker,
    zag::{Props, Zag, strings, use_part, use_zag},
};

options! {
    SelectionMode { Single = "single", Multiple = "multiple", Range = "range" }
}

/// What both take.
struct DateControl {
    value: OneOrMany<String>,
    selection_mode: SelectionMode,
    min: Option<String>,
    max: Option<String>,
    locale: String,
    read_only: bool,
    name: Option<String>,
    disabled: bool,
    id: Option<String>,
}
impl DateControl {
    /// The machine, and the fields that submit its value.
    fn use_machine(self, inline: bool, open: Model<bool>, portal: bool) -> (Zag, Element) {
        let Self { value, selection_mode, min, max, locale, read_only, name, disabled, id } = self;
        let (value, open) = (use_one_or_many(value), use_model(open));
        let dates = value.get();
        let props = Props::new()
            .set("id", id)
            .set("inline", inline)
            .set("open", open.get())
            .set("portal", portal)
            .set("value", dates.clone())
            .set("selectionMode", selection_mode.as_str())
            .set("min", min)
            .set("max", max)
            .set("locale", locale)
            .set("readOnly", read_only)
            .set("disabled", disabled);
        let zag = use_zag(kinds::date_picker, None, props, move |name, event| match name {
            "open" => open.set(event.is_truthy()),
            _ => value.set(strings(event)),
        });
        let date = |index: usize| dates.get(index).cloned().unwrap_or_default();
        let fields = name.map_or_else(Vec::new, |name| match selection_mode {
            SelectionMode::Single => vec![(name, date(0))],
            SelectionMode::Range => vec![(format!("{name}[start]"), date(0)), (format!("{name}[end]"), date(1))],
            SelectionMode::Multiple => dates.iter().map(|date| (format!("{name}[]"), date.clone())).collect(),
        });
        (zag, hidden_fields(fields, disabled))
    }
}

/// The months appear once the page runs; until then the calendar keeps its height.
fn use_view(zag: Zag) -> Element {
    let classes = Props::new()
        .set("viewControl", date_picker::VIEW_CONTROL)
        .set("navButton", date_picker::NAV_BUTTON)
        .set("viewTrigger", date_picker::VIEW_TRIGGER)
        .set("weekDay", date_picker::WEEK_DAY)
        .set("dayCell", date_picker::DAY_CELL)
        .set("day", date_picker::DAY);
    let onmounted = use_part(zag, "calendar", classes);
    rsx! { div { onmounted, class: "min-h-72 min-w-64" } }
}

/// An always visible calendar. Dates are ISO ("2026-01-31"): a `String` for a
/// single one, a `Vec<String>` for several or for a range.
#[component]
pub fn Calendar(
    #[props(default, into)] value: OneOrMany<String>, #[props(default)] selection_mode: SelectionMode, #[props(into)] min: Option<String>,
    #[props(into)] max: Option<String>, #[props(default = "en-US".to_string(), into)] locale: String, #[props(default)] read_only: bool,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let control = DateControl { value, selection_mode, min, max, locale, read_only, name, disabled, id };
    let (zag, fields) = control.use_machine(true, Model::default(), false);
    let onmounted = use_part(zag, "root", Props::new());
    let view = use_view(zag);
    rsx! { div { onmounted, class: merge(date_picker::CALENDAR, &class), ..attributes, {view} {fields} } }
}

/// A field that opens a calendar. Dates are ISO ("2026-01-31"): a `String` for a
/// single one, a `Vec<String>` for several or for a range.
#[component]
pub fn DatePicker(
    #[props(default, into)] value: OneOrMany<String>, #[props(default)] selection_mode: SelectionMode, #[props(into)] min: Option<String>,
    #[props(into)] max: Option<String>, #[props(default = "en-US".to_string(), into)] locale: String,
    /// Bind it to open or close from your code.
    #[props(default, into)]
    open: Model<bool>,
    /// Moves the calendar to the end of the app.
    #[props(default = true)]
    portal: bool, #[props(default)] read_only: bool,
    #[props(into)] placeholder: Option<String>,
    /// Names the field.
    #[props(default = "Choose date".to_string(), into)]
    aria_label: String,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let control = DateControl { value, selection_mode, min, max, locale, read_only, name, disabled, id };
    let (zag, fields) = control.use_machine(false, open, portal);
    let root = use_part(zag, "root", Props::new());
    let control = use_part(zag, "control", Props::new());
    let input = use_part(zag, "input", Props::new().set("placeholder", placeholder).set("ariaLabel", &*aria_label));
    let trigger = use_part(zag, "trigger", Props::new());
    let content = use_part(zag, "content", Props::new());
    let view = use_view(zag);
    let content = use_anchored(
        zag,
        date_picker::POSITIONER,
        rsx! { div { onmounted: content, "data-state": "closed", inert: true, hidden: true, class: date_picker::CONTENT, {view} } },
    );
    rsx! {
        div { onmounted: root, class: merge(date_picker::ROOT, &class), ..attributes,
            div { onmounted: control, class: date_picker::CONTROL,
                input { r#type: "text", onmounted: input, aria_label, class: date_picker::INPUT }
                button { r#type: "button", onmounted: trigger, aria_label: "Open calendar", class: date_picker::TRIGGER,
                    Icon { path: CALENDAR, class: "h-[18px] w-[18px]" }
                }
            }
            {fields}
            {content}
        }
    }
}
