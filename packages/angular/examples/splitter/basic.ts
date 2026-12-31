import { Component, signal } from "@angular/core"
import { WabiSplitter, WabiSplitterPanel, WabiSplitterResizeTrigger } from "@wabikit/angular"

@Component({
  selector: "splitter-example",
  imports: [WabiSplitter, WabiSplitterPanel, WabiSplitterResizeTrigger],
  template: `
    <div class="h-48">
      <div wabiSplitter [(size)]="sizes" [panels]="panels" class="rounded-md border border-border">
        <div wabiSplitterPanel id="list" class="p-4 text-sm">List</div>
        <div wabiSplitterResizeTrigger id="list:detail" aria-label="Resize the list"></div>
        <div wabiSplitterPanel id="detail" class="p-4 text-sm">Detail</div>
      </div>
    </div>
  `,
})
export default class SplitterExample {
  readonly panels = [{ id: "list", minSize: 20 }, { id: "detail", minSize: 30 }]
  readonly sizes = signal([30, 70])
}
