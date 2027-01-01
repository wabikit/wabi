use dioxus::prelude::*;
use wabikit_dioxus::*;

fn files() -> Vec<TreeNode> {
    let lib = TreeNode::new("lib", "lib").children(vec![TreeNode::new("cn", "cn.ts")]);
    let index = TreeNode::new("index", "index.ts").icon(TreeIcon::File);
    vec![
        TreeNode::new("src", "src").icon(TreeIcon::Folder).children(vec![index, lib]),
        TreeNode::new("readme", "README.md").icon(TreeIcon::File),
    ]
}

#[component]
pub fn Navigation() -> Element {
    let tab = use_signal(|| "one".to_string());
    let picked = use_signal(Vec::<String>::new);
    let checked = use_signal(Vec::<String>::new);
    let page = use_signal(|| 0);
    let sizes = use_signal(|| vec![50.0, 50.0]);
    let rounded = sizes.read().iter().map(|size: &f64| size.round().to_string()).collect::<Vec<_>>().join(",");
    rsx! {
        NavigationMenu { aria_label: "Main",
            NavigationMenuList {
                NavigationMenuItem { value: "products",
                    NavigationMenuTrigger { "Products" }
                    NavigationMenuContent {
                        NavigationMenuLink { href: "#wabi", "Wabi" }
                    }
                }
            }
        }
        Accordion { value: vec!["a"],
            AccordionItem { value: "a",
                AccordionHeader { level: 2, AccordionTrigger { "First" } }
                AccordionContent { "First body" }
            }
            AccordionItem { value: "b",
                AccordionHeader { level: 2, AccordionTrigger { "Second" } }
                AccordionContent { "Second body" }
            }
        }
        Collapsible {
            CollapsibleTrigger { "More details" }
            CollapsibleContent { "Hidden body" }
        }
        Tabs { value: tab, variant: TabsVariant::Underline,
            TabsList { aria_label: "Sections",
                TabsTrigger { value: "one", "One" }
                TabsTrigger { value: "off", disabled: true, "Off" }
                TabsTrigger { value: "two", "Two" }
            }
            TabsContent { value: "one", "Panel one" }
            TabsContent { value: "two", "Panel two" }
        }
        TreeView { selected: picked, items: files(), label: "Files" }
        TreeView { checked, items: files(), label: "Pick files", with_checkboxes: true, expanded: vec!["src"] }
        output { "data-testid": "tree", "{picked.read().join(\",\")}|{checked.read().join(\",\")}" }
        Carousel { page, slide_count: 3, aria_label: "Photos",
            CarouselItemGroup {
                for index in 0..3 {
                    CarouselItem { key: "{index}", index,
                        div { class: "grid h-32 place-items-center bg-muted", "Slide {index + 1}" }
                    }
                }
            }
            CarouselControl {
                CarouselPrevTrigger {}
                CarouselIndicatorGroup {
                    for index in 0..3 {
                        CarouselIndicator { key: "{index}", index }
                    }
                }
                CarouselNextTrigger {}
            }
        }
        div { class: "h-32",
            Splitter {
                size: sizes,
                panels: vec![SplitterLimits::new("a").min(20.0), SplitterLimits::new("b").min(20.0)],
                class: "rounded-md border border-border",
                SplitterPanel { id: "a", "Left" }
                SplitterResizeTrigger { id: "a:b" }
                SplitterPanel { id: "b", "Right" }
            }
        }
        output { "data-testid": "nav-state", "{page} {rounded}" }
    }
}
