use leptos::{context::Provider, either::EitherOf3, prelude::*};

use super::table::RowContext;
use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_DOWN, CHEVRON_UP, Icon, SORT},
    part::expect,
    recipes::data_table,
};

#[derive(Clone, Copy)]
struct DataTableContext {
    selected: Model<Vec<String>>,
    /// The values of the checkboxes on the page.
    rows: RwSignal<Vec<String>>,
    announcement: RwSignal<String>,
}
impl DataTableContext {
    fn count(&self) -> usize {
        self.rows.with(|rows| self.selected.with(|selected| rows.iter().filter(|row| selected.contains(row)).count()))
    }
    fn toggle(&self, values: Vec<String>, on: bool) {
        let mut selected = self.selected.get_untracked();
        selected.retain(|value| !values.contains(value));
        if on {
            selected.extend(values);
        }
        self.announcement.set(match selected.len() {
            0 => "No rows selected".into(),
            1 => "1 row selected".into(),
            count => format!("{count} rows selected"),
        });
        self.selected.set(selected);
    }
}

/// Row selection for a Table.
#[component]
pub fn DataTable(
    /// The values of the selected rows.
    #[prop(optional, into)]
    selected: Model<Vec<String>>,
    #[prop(optional, into)] class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let announcement = RwSignal::new(String::new());
    view! {
        <Provider value=DataTableContext { selected, rows: RwSignal::new(Vec::new()), announcement }>
            <div class=move || class.get()>{children()} <span role="status" class="sr-only">{announcement}</span></div>
        </Provider>
    }
}

/// Selects the row with that `value`, or every row with `select_all`.
#[component]
pub fn DataTableCheckbox(
    #[prop(optional, into)] value: String, #[prop(optional)] select_all: bool,
    /// Names the row for screen readers.
    #[prop(optional, into)]
    row_label: Option<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let table = expect::<DataTableContext>("DataTable");
    let own = value.clone();
    let checked = Memo::new(move |_| {
        if select_all {
            table.count() > 0 && table.count() == table.rows.with(Vec::len)
        } else {
            table.selected.with(|selected| selected.contains(&own))
        }
    });
    if !select_all {
        let (own, row) = (value.clone(), use_context::<RowContext>());
        table.rows.update(|rows| rows.push(own.clone()));
        on_cleanup(move || _ = table.rows.try_update(|rows| rows.retain(|row| *row != own)));
        if let Some(RowContext(row)) = row {
            row.set(checked.get_untracked());
            Effect::new(move |_| row.set(checked.get()));
            on_cleanup(move || _ = row.try_set(false));
        }
    }
    let label = if select_all { "Select all rows".into() } else { format!("Select row {}", row_label.as_ref().unwrap_or(&value)) };
    let own = value.clone();
    let change = move |event| {
        let values = if select_all { table.rows.get_untracked() } else { vec![own.clone()] };
        table.toggle(values, event_target_checked(&event));
    };
    let some = move || select_all && !checked.get() && table.count() > 0;
    view! {
        <input
            type="checkbox"
            value=value
            aria-label=label
            checked=checked.get_untracked()
            prop:checked=move || checked.get()
            prop:indeterminate=some
            on:change=change
            class=move || merge(data_table::CHECKBOX, class)
        />
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SortOrder {
    Ascending,
    Descending,
}

/// A button that sorts: listen to `on:click`. With an `href`, a link.
#[component]
pub fn DataTableColumnHeader(
    #[prop(optional, into)] sorted: Signal<Option<SortOrder>>, #[prop(optional, into)] href: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let class = move || merge(data_table::COLUMN_HEADER, class);
    let arrow = move || match sorted.get() {
        Some(SortOrder::Ascending) => EitherOf3::A(view! {
            <Icon path=CHEVRON_UP class="h-3.5 w-3.5" />
            <span class="sr-only">", sorted ascending"</span>
        }),
        Some(SortOrder::Descending) => EitherOf3::B(view! {
            <Icon path=CHEVRON_DOWN class="h-3.5 w-3.5" />
            <span class="sr-only">", sorted descending"</span>
        }),
        None => EitherOf3::C(view! { <Icon path=SORT class="h-3.5 w-3.5 opacity-50" /> }),
    };
    if href.get_untracked().is_some() {
        view! { <a href=move || href.get() class=class>{children()} {arrow}</a> }.into_any()
    } else {
        view! { <button type="button" class=class>{children()} {arrow}</button> }.into_any()
    }
}
