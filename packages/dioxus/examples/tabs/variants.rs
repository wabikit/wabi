use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "grid gap-8",
            for variant in [TabsVariant::Pill, TabsVariant::Underline] {
                Tabs { key: "{variant.as_str()}", value: "day", variant,
                    TabsList { aria_label: "Period, {variant.as_str()}",
                        TabsTrigger { value: "day", "Day" }
                        TabsTrigger { value: "week", "Week" }
                        TabsTrigger { value: "month", "Month" }
                    }
                    TabsContent { value: "day", "Today" }
                    TabsContent { value: "week", "This week" }
                    TabsContent { value: "month", "This month" }
                }
            }
        }
    }
}
