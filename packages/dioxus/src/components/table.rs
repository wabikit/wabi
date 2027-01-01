use dioxus::prelude::*;

use crate::{class::merge, part::parts, recipes::table};

parts! {
    /// Scrolls a wide table sideways.
    TableContainer = div table::WRAPPER;
    Table = table table::ROOT;
    TableHeader = thead table::HEADER;
    TableBody = tbody table::BODY;
    TableFooter = tfoot table::FOOTER;
    TableCell = td table::CELL;
    TableCaption = caption table::CAPTION;
}

/// Set by the DataTableCheckbox of the row.
#[derive(Clone, Copy)]
pub(super) struct RowContext(pub Signal<bool>);

#[component]
pub fn TableRow(
    /// A DataTableCheckbox inside marks the row by itself.
    #[props(default)]
    selected: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let RowContext(checked) = use_context_provider(|| RowContext(Signal::new(false)));
    let selected = selected || checked();
    rsx! {
        tr {
            "data-state": selected.then_some("selected"),
            "aria-selected": selected.then_some("true"),
            onclick,
            class: merge(table::ROW, &class),
            ..attributes,
            {children}
        }
    }
}
#[component]
pub fn TableHead(
    #[props(default = "col".to_string(), into)] scope: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes, extends = th)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { th { scope, class: merge(table::HEAD, &class), ..attributes, {children} } }
}
