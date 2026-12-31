use leptos::{context::Provider, prelude::*};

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
pub(super) struct RowContext(pub RwSignal<bool>);

#[component]
pub fn TableRow(
    /// A DataTableCheckbox inside marks the row by itself.
    #[prop(optional, into)]
    selected: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let checked = RwSignal::new(false);
    let selected = move || selected.get() || checked.get();
    view! {
        <Provider value=RowContext(checked)>
            <tr
                data-state=move || selected().then_some("selected")
                aria-selected=move || selected().then_some("true")
                class=move || merge(table::ROW, class)
            >
                {children()}
            </tr>
        </Provider>
    }
}
#[component]
pub fn TableHead(
    #[prop(default = "col")] scope: &'static str,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <th scope=scope class=move || merge(table::HEAD, class)>{children()}</th> }
}
