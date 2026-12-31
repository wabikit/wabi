use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Basics() -> impl IntoView {
    let people = [("1", "Ada"), ("2", "Grace"), ("3", "Alan")];
    let selected = RwSignal::new(Vec::<String>::new());
    let sorted = RwSignal::new(None);
    let sort =
        move |_| sorted.set(Some(if sorted.get() == Some(SortOrder::Ascending) { SortOrder::Descending } else { SortOrder::Ascending }));
    let row = move |(id, name): (&'static str, &'static str)| {
        view! {
            <TableRow attr:data-testid=format!("row-{id}")>
                <TableCell>
                    <DataTableCheckbox value=id row_label=name />
                </TableCell>
                <TableCell>{name}</TableCell>
            </TableRow>
        }
    };
    view! {
        <Alert>
            <AlertTitle>"Heads up"</AlertTitle>
            <AlertDescription>"Something happened."</AlertDescription>
        </Alert>
        <div class="flex items-center gap-4">
            <Avatar>
                <AvatarFallback>"AL"</AvatarFallback>
            </Avatar>
            <Badge>"New"</Badge>
            <Badge appearance=BadgeAppearance::Secondary>"Beta"</Badge>
            <Separator orientation=Orientation::Vertical class="h-6" />
            <Skeleton class="h-6 w-32" />
        </div>
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink href="#">"Home"</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbPage>"Leptos"</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        <Card>
            <CardHeader>
                <CardTitle>"Plan"</CardTitle>
                <CardDescription>"Your usage"</CardDescription>
            </CardHeader>
            <CardContent>
                <Progress value=30.0 aria_label="Usage" />
            </CardContent>
            <CardFooter>
                <Button>"Upgrade"</Button>
            </CardFooter>
        </Card>
        <Separator decorative=false />
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink href="#">"1"</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink href="#" active=true>"2"</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                    <PaginationNext href="#" />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
        <DataTable selected>
            <TableContainer>
                <Table>
                    <TableCaption>"People"</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>
                                <DataTableCheckbox select_all=true />
                            </TableHead>
                            <TableHead>
                                <DataTableColumnHeader sorted on:click=sort>"Name"</DataTableColumnHeader>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>{people.map(row).collect_view()}</TableBody>
                </Table>
            </TableContainer>
        </DataTable>
        <output data-testid="selected">{move || selected.get().join(",")}</output>
    }
}
