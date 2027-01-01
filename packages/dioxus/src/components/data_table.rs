use dioxus::{
    core::{current_scope_id, use_drop},
    prelude::*,
};

use super::table::RowContext;
use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_DOWN, CHEVRON_UP, Icon, SORT},
    model::{Bound, use_model},
    part::expect,
    recipes::data_table,
    zag::use_property,
};

#[derive(Clone, Copy)]
struct DataTableContext {
    selected: Bound<Vec<String>>,
    /// The checkboxes on the page, with their values.
    rows: Signal<Vec<(ScopeId, String)>>,
    announcement: Signal<String>,
}
impl DataTableContext {
    fn count(&self) -> usize {
        let selected = self.selected.get();
        self.rows.read().iter().filter(|(_, row)| selected.contains(row)).count()
    }
    fn toggle(&mut self, values: Vec<String>, on: bool) {
        let mut selected = self.selected.peek();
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
    #[props(default, into)]
    selected: Model<Vec<String>>,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let selected = use_model(selected);
    let table =
        use_context_provider(|| DataTableContext { selected, rows: Signal::new(Vec::new()), announcement: Signal::new(String::new()) });
    rsx! {
        div { ..attributes,
            {children}
            span { role: "status", class: "sr-only", {table.announcement} }
        }
    }
}

/// Selects the row with that `value`, or every row with `select_all`.
#[component]
pub fn DataTableCheckbox(
    #[props(default, into)] value: String, #[props(default)] select_all: bool,
    /// Names the row for screen readers.
    #[props(into)]
    row_label: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let mut table: DataTableContext = expect("DataTable");
    let row = use_hook(try_consume_context::<RowContext>);
    let checked =
        if select_all { table.count() > 0 && table.count() == table.rows.read().len() } else { table.selected.get().contains(&value) };
    let some = select_all && !checked && table.count() > 0;
    let mut current = use_signal(|| value.clone());
    if *current.peek() != value {
        current.set(value.clone());
    }
    let (id, mut rows) = (use_hook(current_scope_id), table.rows);
    use_effect(move || {
        let own = current();
        if select_all {
            return;
        }
        let mut rows = rows.write();
        match rows.iter_mut().find(|(row, _)| *row == id) {
            Some((_, value)) => *value = own,
            None => rows.push((id, own)),
        }
    });
    let mark = move |on: bool| {
        if let (false, Some(RowContext(mut row))) = (select_all, row)
            && row.try_peek().is_ok_and(|current| *current != on)
        {
            row.set(on);
        }
    };
    use_effect(move || mark(table.selected.get().contains(&current())));
    use_drop(move || {
        if let Ok(mut rows) = rows.try_write() {
            rows.retain(|(row, _)| *row != id);
        }
        mark(false);
    });
    let label = if select_all { "Select all rows".into() } else { format!("Select row {}", row_label.as_ref().unwrap_or(&value)) };
    let onmounted = use_property("indeterminate", some);
    let own = value.clone();
    rsx! {
        input {
            r#type: "checkbox",
            value,
            aria_label: label,
            checked,
            onmounted,
            onchange: move |event| {
                let values = if select_all { rows.peek().iter().map(|(_, row)| row.clone()).collect() } else { vec![own.clone()] };
                table.toggle(values, event.checked());
            },
            class: merge(data_table::CHECKBOX, &class),
            ..attributes,
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SortOrder {
    Ascending,
    Descending,
}

/// A button that sorts: listen to `onclick`. With an `href`, a link.
#[component]
pub fn DataTableColumnHeader(
    #[props(default)] sorted: Option<SortOrder>, #[props(into)] href: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let class = merge(data_table::COLUMN_HEADER, &class);
    let arrow = match sorted {
        Some(SortOrder::Ascending) => rsx! {
            Icon { path: CHEVRON_UP, class: "h-3.5 w-3.5" }
            span { class: "sr-only", ", sorted ascending" }
        },
        Some(SortOrder::Descending) => rsx! {
            Icon { path: CHEVRON_DOWN, class: "h-3.5 w-3.5" }
            span { class: "sr-only", ", sorted descending" }
        },
        None => rsx! { Icon { path: SORT, class: "h-3.5 w-3.5 opacity-50" } },
    };
    match href {
        Some(href) => rsx! { a { href, onclick, class, ..attributes, {children} " " {arrow} } },
        None => rsx! { button { r#type: "button", onclick, class, ..attributes, {children} " " {arrow} } },
    }
}
