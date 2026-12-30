import Basics from "./pages/Basics.vue"
import Forms from "./pages/Forms.vue"
import Home from "./pages/Home.vue"
import Navigation from "./pages/Navigation.vue"
import Overlays from "./pages/Overlays.vue"
import Pickers from "./pages/Pickers.vue"
import SidebarPage from "./pages/SidebarPage.vue"

export const pages = { home: Home, basics: Basics, forms: Forms, pickers: Pickers, overlays: Overlays, navigation: Navigation, sidebar: SidebarPage }
export type PageName = keyof typeof pages

export function pageFrom(search: string): PageName {
  const name = new URLSearchParams(search).get("page")
  return name && name in pages ? (name as PageName) : "home"
}
