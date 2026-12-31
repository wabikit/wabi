import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from "@angular/core"
import { WabiButton } from "@wabikit/angular"
import { Basics } from "./pages/basics"
import { Forms } from "./pages/forms"
import { Home } from "./pages/home"
import { Navigation } from "./pages/navigation"
import { Overlays } from "./pages/overlays"
import { Pickers } from "./pages/pickers"
import { Sidebar } from "./pages/sidebar"

@Component({
  selector: "wabi-playground",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Basics, Forms, Home, Navigation, Overlays, Pickers, Sidebar, WabiButton],
  template: `
    @if (page === "sidebar") {
      <div pageSidebar></div>
    } @else {
      <main class="mx-auto grid max-w-3xl gap-10 p-10">
        <header class="flex flex-wrap items-center gap-2">
          <h1 class="mr-auto text-2xl font-semibold">Wabi for Angular</h1>
          @for (name of pages; track name) { <a [href]="'/?page=' + name" class="text-sm underline">{{ name }}</a> }
          <button wabiButton appearance="outline" size="sm" (click)="toggle('mode', 'dark', 'light')">Dark</button>
          <button wabiButton appearance="outline" size="sm" (click)="toggle('theme', 'rose', 'default')">Rose</button>
        </header>
        @switch (page) {
          @case ("basics") { <div pageBasics></div> }
          @case ("forms") { <div pageForms></div> }
          @case ("pickers") { <div pagePickers></div> }
          @case ("overlays") { <div pageOverlays></div> }
          @case ("navigation") { <div pageNavigation></div> }
          @default { <div pageHome></div> }
        }
      </main>
    }
  `,
})
export class Playground {
  private readonly document = inject(DOCUMENT)
  readonly pages = ["home", "basics", "forms", "pickers", "overlays", "navigation", "sidebar"]
  readonly page = new URLSearchParams(this.document.location.search).get("page") ?? "home"

  toggle(key: "mode" | "theme", on: string, off: string) {
    const { dataset } = this.document.documentElement
    dataset[key] = dataset[key] === on ? off : on
  }
}
