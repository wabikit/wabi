use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <Accordion value=vec!["shipping"] class="max-w-md">
            <AccordionItem value="shipping">
                <AccordionHeader>
                    <AccordionTrigger>"How long does shipping take?"</AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>"Three to five working days."</AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
                <AccordionHeader>
                    <AccordionTrigger>"Can I return an order?"</AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>"Yes, within 30 days."</AccordionContent>
            </AccordionItem>
        </Accordion>
    }
}
