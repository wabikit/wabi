use leptos::prelude::*;

use crate::{
    Model, OneOrMany,
    class::merge,
    floating::anchored,
    icon::{CALENDAR, Icon},
    kinds,
    part::{hidden_fields, options},
    recipes::date_picker,
    zag::{Props, Zag, attach, optional, strings},
};

options! {
    SelectionMode { Single = "single", Multiple = "multiple", Range = "range" }
}

/// The machine of both, and the fields that submit it.
struct DateControl {
    value: OneOrMany<String>,
    selection_mode: SelectionMode,
    min: MaybeProp<String>,
    max: MaybeProp<String>,
    locale: Signal<String>,
    read_only: Signal<bool>,
    name: MaybeProp<String>,
    disabled: Signal<bool>,
    id: MaybeProp<String>,
}
impl DateControl {
    fn start(self, inline: bool, open: Model<bool>, portal: bool) -> (Zag, impl IntoView) {
        let Self { value, selection_mode, min, max, locale, read_only, name, disabled, id } = self;
        let props = move || {
            Props::new()
                .set("id", optional(id))
                .set("inline", inline)
                .set("open", open.get())
                .set("portal", portal)
                .set("value", value.get())
                .set("selectionMode", selection_mode.as_str())
                .set("min", optional(min))
                .set("max", optional(max))
                .set("locale", locale.get())
                .set("readOnly", read_only.get())
                .set("disabled", disabled.get())
        };
        let zag = Zag::new(kinds::date_picker, None, props, move |name, event| match name {
            "open" => open.set(event.is_truthy()),
            _ => {
                let mut dates = strings(event);
                if !value.many {
                    dates.resize(1, String::new());
                }
                value.set(dates);
            }
        });
        let fields = move || {
            let Some(name) = name.get() else { return Vec::new() };
            let dates = value.get();
            let date = |index: usize| dates.get(index).cloned().unwrap_or_default();
            match selection_mode {
                SelectionMode::Single => vec![(name, date(0))],
                SelectionMode::Range => vec![(format!("{name}[start]"), date(0)), (format!("{name}[end]"), date(1))],
                SelectionMode::Multiple => dates.into_iter().map(|date| (format!("{name}[]"), date)).collect(),
            }
        };
        (zag, hidden_fields(fields, disabled))
    }
}

/// The months appear once the page runs; until then the calendar keeps its height.
fn view(zag: Zag) -> impl IntoView {
    let classes = || {
        Props::new()
            .set("viewControl", date_picker::VIEW_CONTROL)
            .set("navButton", date_picker::NAV_BUTTON)
            .set("viewTrigger", date_picker::VIEW_TRIGGER)
            .set("weekDay", date_picker::WEEK_DAY)
            .set("dayCell", date_picker::DAY_CELL)
            .set("day", date_picker::DAY)
    };
    view! { <div use:attach=zag.part_with("calendar", classes) class="min-h-72 min-w-64"></div> }
}

/// An always visible calendar. Dates are ISO ("2026-01-31"): a `String` for a
/// single one, a `Vec<String>` for several or for a range.
#[component]
pub fn Calendar(
    #[prop(optional, into)] value: OneOrMany<String>, #[prop(optional)] selection_mode: SelectionMode,
    #[prop(optional, into)] min: MaybeProp<String>, #[prop(optional, into)] max: MaybeProp<String>,
    #[prop(default = "en-US".into(), into)] locale: Signal<String>, #[prop(optional, into)] read_only: Signal<bool>,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let control = DateControl { value, selection_mode, min, max, locale, read_only, name, disabled, id };
    let (zag, fields) = control.start(true, Model::default(), false);
    view! { <div use:attach=zag.part("root") class=move || merge(date_picker::CALENDAR, class)>{view(zag)} {fields}</div> }
}

/// A field that opens a calendar. Dates are ISO ("2026-01-31"): a `String` for a
/// single one, a `Vec<String>` for several or for a range.
#[component]
pub fn DatePicker(
    #[prop(optional, into)] value: OneOrMany<String>, #[prop(optional)] selection_mode: SelectionMode,
    #[prop(optional, into)] min: MaybeProp<String>, #[prop(optional, into)] max: MaybeProp<String>,
    #[prop(default = "en-US".into(), into)] locale: Signal<String>,
    /// Bind it to open or close from your code.
    #[prop(optional, into)]
    open: Model<bool>,
    /// Moves the calendar under `<body>`.
    #[prop(default = true)]
    portal: bool, #[prop(optional, into)] read_only: Signal<bool>,
    #[prop(optional, into)] placeholder: MaybeProp<String>,
    /// Names the field.
    #[prop(default = "Choose date".into(), into)]
    aria_label: String,
    /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let control = DateControl { value, selection_mode, min, max, locale, read_only, name, disabled, id };
    let (zag, fields) = control.start(false, open, portal);
    let label = aria_label.clone();
    let input = move || Props::new().set("placeholder", optional(placeholder)).set("ariaLabel", &*label);
    let content = view! {
        <div use:attach=zag.part("content") data-state="closed" inert hidden class=date_picker::CONTENT>
            {view(zag)}
        </div>
    };
    view! {
        <div use:attach=zag.part("root") class=move || merge(date_picker::ROOT, class)>
            <div use:attach=zag.part("control") class=date_picker::CONTROL>
                <input type="text" use:attach=zag.part_with("input", input) aria-label=aria_label class=date_picker::INPUT />
                <button type="button" use:attach=zag.part("trigger") aria-label="Open calendar" class=date_picker::TRIGGER>
                    <Icon path=CALENDAR class="h-[18px] w-[18px]" />
                </button>
            </div>
            {fields}
            {anchored(zag, date_picker::POSITIONER, content.into_any())}
        </div>
    }
}
