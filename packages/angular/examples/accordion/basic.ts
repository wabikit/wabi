import { Component } from "@angular/core"
import {
  WabiAccordion, WabiAccordionContent, WabiAccordionHeader, WabiAccordionItem,
  WabiAccordionTrigger,
} from "@wabikit/angular"

@Component({
  selector: "accordion-example",
  imports: [
    WabiAccordion, WabiAccordionContent, WabiAccordionHeader, WabiAccordionItem,
    WabiAccordionTrigger,
  ],
  template: `
    <div wabiAccordion [value]="['shipping']" class="max-w-md">
      <div wabiAccordionItem value="shipping">
        <h3 wabiAccordionHeader><button wabiAccordionTrigger>How long does shipping take?</button></h3>
        <div wabiAccordionContent>Three to five working days.</div>
      </div>
      <div wabiAccordionItem value="returns">
        <h3 wabiAccordionHeader><button wabiAccordionTrigger>Can I return an order?</button></h3>
        <div wabiAccordionContent>Yes, within 30 days.</div>
      </div>
    </div>
  `,
})
export default class AccordionExample {}
