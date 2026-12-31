import { Component } from "@angular/core"
import { WabiTabs, WabiTabsContent, WabiTabsList, WabiTabsTrigger } from "@wabikit/angular"

@Component({
  selector: "tabs-variants-example",
  imports: [WabiTabs, WabiTabsContent, WabiTabsList, WabiTabsTrigger],
  template: `
    <div class="grid gap-8">
      @for (variant of variants; track variant) {
        <div wabiTabs value="day" [variant]="variant">
          <div wabiTabsList [attr.aria-label]="'Period, ' + variant">
            <button wabiTabsTrigger value="day">Day</button>
            <button wabiTabsTrigger value="week">Week</button>
            <button wabiTabsTrigger value="month">Month</button>
          </div>
          <div wabiTabsContent value="day">Today</div>
          <div wabiTabsContent value="week">This week</div>
          <div wabiTabsContent value="month">This month</div>
        </div>
      }
    </div>
  `,
})
export default class TabsVariantsExample {
  readonly variants = ["pill", "underline"] as const
}
