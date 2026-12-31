use leptos::prelude::*;
use wabikit_leptos::*;

fn files() -> Vec<TreeNode> {
    let lib = TreeNode::new("lib", "lib").children(vec![TreeNode::new("cn", "cn.ts")]);
    let index = TreeNode::new("index", "index.ts").icon(TreeIcon::File);
    vec![
        TreeNode::new("src", "src").icon(TreeIcon::Folder).children(vec![index, lib]),
        TreeNode::new("readme", "README.md").icon(TreeIcon::File),
    ]
}

#[component]
pub fn Navigation() -> impl IntoView {
    let tab = RwSignal::new("one".to_string());
    let picked = RwSignal::new(Vec::<String>::new());
    let checked = RwSignal::new(Vec::<String>::new());
    let page = RwSignal::new(0);
    let sizes = RwSignal::new(vec![50.0, 50.0]);
    let panels = vec![SplitterLimits::new("a").min(20.0), SplitterLimits::new("b").min(20.0)];
    let rounded = move || sizes.get().iter().map(|size: &f64| size.round().to_string()).collect::<Vec<_>>().join(",");
    let slide = |index: u32| {
        view! {
            <CarouselItem index>
                <div class="grid h-32 place-items-center bg-muted">{format!("Slide {}", index + 1)}</div>
            </CarouselItem>
        }
    };
    view! {
        <NavigationMenu attr:aria-label="Main">
            <NavigationMenuList>
                <NavigationMenuItem value="products">
                    <NavigationMenuTrigger>"Products"</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <NavigationMenuLink href="#wabi">"Wabi"</NavigationMenuLink>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
        <Accordion value=vec!["a"]>
            <AccordionItem value="a">
                <AccordionHeader level=2>
                    <AccordionTrigger>"First"</AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>"First body"</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
                <AccordionHeader level=2>
                    <AccordionTrigger>"Second"</AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>"Second body"</AccordionContent>
            </AccordionItem>
        </Accordion>
        <Collapsible>
            <CollapsibleTrigger>"More details"</CollapsibleTrigger>
            <CollapsibleContent>"Hidden body"</CollapsibleContent>
        </Collapsible>
        <Tabs value=tab variant=TabsVariant::Underline>
            <TabsList attr:aria-label="Sections">
                <TabsTrigger value="one">"One"</TabsTrigger>
                <TabsTrigger value="off" disabled=true>"Off"</TabsTrigger>
                <TabsTrigger value="two">"Two"</TabsTrigger>
            </TabsList>
            <TabsContent value="one">"Panel one"</TabsContent>
            <TabsContent value="two">"Panel two"</TabsContent>
        </Tabs>
        <TreeView selected=picked items=files() label="Files" />
        <TreeView checked items=files() label="Pick files" with_checkboxes=true expanded=vec!["src"] />
        <output data-testid="tree">{move || format!("{}|{}", picked.get().join(","), checked.get().join(","))}</output>
        <Carousel page slide_count=3 attr:aria-label="Photos">
            <CarouselItemGroup>{(0..3).map(slide).collect_view()}</CarouselItemGroup>
            <CarouselControl>
                <CarouselPrevTrigger />
                <CarouselIndicatorGroup>{(0..3).map(|index| view! { <CarouselIndicator index /> }).collect_view()}</CarouselIndicatorGroup>
                <CarouselNextTrigger />
            </CarouselControl>
        </Carousel>
        <div class="h-32">
            <Splitter size=sizes panels class="rounded-md border border-border">
                <SplitterPanel id="a">"Left"</SplitterPanel>
                <SplitterResizeTrigger id="a:b" />
                <SplitterPanel id="b">"Right"</SplitterPanel>
            </Splitter>
        </div>
        <output data-testid="nav-state">{move || format!("{} {}", page.get(), rounded())}</output>
    }
}
