import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core"
import {
  WabiAccordion, WabiAccordionContent, WabiAccordionHeader, WabiAccordionItem, WabiAccordionTrigger, WabiCarousel, WabiCarouselControl,
  WabiCarouselIndicator, WabiCarouselIndicatorGroup, WabiCarouselItem, WabiCarouselItemGroup, WabiCarouselNextTrigger, WabiCarouselPrevTrigger,
  WabiCollapsible, WabiCollapsibleContent, WabiCollapsibleTrigger, WabiNavigationMenu, WabiNavigationMenuContent, WabiNavigationMenuItem,
  WabiNavigationMenuLink, WabiNavigationMenuList, WabiNavigationMenuTrigger, WabiSplitter, WabiSplitterPanel, WabiSplitterResizeTrigger, WabiTabs,
  WabiTabsContent, WabiTabsList, WabiTabsTrigger, WabiTreeView, type TreeNode,
} from "@wabikit/angular"

@Component({
  selector: "[pageNavigation]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WabiAccordion, WabiAccordionContent, WabiAccordionHeader, WabiAccordionItem, WabiAccordionTrigger, WabiCarousel, WabiCarouselControl,
    WabiCarouselIndicator, WabiCarouselIndicatorGroup, WabiCarouselItem, WabiCarouselItemGroup, WabiCarouselNextTrigger, WabiCarouselPrevTrigger,
    WabiCollapsible, WabiCollapsibleContent, WabiCollapsibleTrigger, WabiNavigationMenu, WabiNavigationMenuContent, WabiNavigationMenuItem,
    WabiNavigationMenuLink, WabiNavigationMenuList, WabiNavigationMenuTrigger, WabiSplitter, WabiSplitterPanel, WabiSplitterResizeTrigger, WabiTabs,
    WabiTabsContent, WabiTabsList, WabiTabsTrigger, WabiTreeView,
  ],
  host: { class: "contents" },
  templateUrl: "./navigation.html",
})
export class Navigation {
  readonly tab = signal("one")
  readonly files: TreeNode[] = [
    { value: "src", label: "src", icon: "folder", children: [{ value: "index", label: "index.ts", icon: "file" }, { value: "lib", label: "lib", children: [{ value: "cn", label: "cn.ts" }] }] },
    { value: "readme", label: "README.md", icon: "file" },
  ]
  readonly panels = [{ id: "a", minSize: 20 }, { id: "b", minSize: 20 }]
  readonly picked = signal<string[]>([])
  readonly checked = signal<string[]>([])
  readonly sizes = signal([50, 50])
  readonly page = signal(0)
  readonly rounded = computed(() => this.sizes().map(Math.round).join())
}
