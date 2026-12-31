use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let people = RwSignal::new(vec![("1", "Ada", "Admin"), ("2", "Grace", "Editor"), ("3", "Alan", "Editor")]);
    let selected = RwSignal::new(Vec::<String>::new());
    let sorted = RwSignal::new(None);
    let sort = move |_| {
        let ascending = sorted.get() != Some(SortOrder::Ascending);
        sorted.set(Some(if ascending { SortOrder::Ascending } else { SortOrder::Descending }));
        people.update(|people| {
            people.sort_by_key(|person| person.1);
            if !ascending {
                people.reverse();
            }
        });
    };
    let aria_sort = move || {
        sorted.get().map(|order| match order {
            SortOrder::Ascending => "ascending",
            SortOrder::Descending => "descending",
        })
    };

    view! {
        <DataTable selected>
            <TableContainer>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead class="w-10">
                                <DataTableCheckbox select_all=true />
                            </TableHead>
                            <TableHead attr:aria-sort=aria_sort>
                                <DataTableColumnHeader sorted on:click=sort>"Name"</DataTableColumnHeader>
                            </TableHead>
                            <TableHead>"Role"</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <For each=move || people.get() key=|person| person.0 let((id, name, role))>
                            <TableRow>
                                <TableCell>
                                    <DataTableCheckbox value=id row_label=name />
                                </TableCell>
                                <TableCell>{name}</TableCell>
                                <TableCell>{role}</TableCell>
                            </TableRow>
                        </For>
                    </TableBody>
                </Table>
            </TableContainer>
        </DataTable>
        <p class="mt-4 text-sm text-muted-foreground">{move || selected.read().len()} " selected"</p>
    }
}
