use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        Accordion { value: vec!["shipping"], class: "max-w-md",
            AccordionItem { value: "shipping",
                AccordionHeader {
                    AccordionTrigger { "How long does shipping take?" }
                }
                AccordionContent { "Three to five working days." }
            }
            AccordionItem { value: "returns",
                AccordionHeader {
                    AccordionTrigger { "Can I return an order?" }
                }
                AccordionContent { "Yes, within 30 days." }
            }
        }
    }
}
