import { createSSRApp, h } from "vue"
import * as wabi from "../src"
import App from "./App.vue"
import { pageFrom } from "./pages"

const items = [{ value: "a", label: "Alpha" }]

/**
 * Rendered in Node by vite.playground.config.ts, hydrated by hydration-client.ts.
 * With ?page=... it is that playground page, otherwise overlays that start open.
 */
export const createPage = (search: string) =>
  search.includes("page=")
    ? createSSRApp(App, { page: pageFrom(search) })
    : createSSRApp({
        render: () => [
          h(wabi.Dialog, { defaultOpen: true }, () =>
            h(wabi.DialogContent, () => [h(wabi.DialogTitle, () => "Welcome"), h(wabi.DialogCancel, () => "Close")]),
          ),
          h(wabi.Select, { items, defaultValue: "a" }, () => [
            h(wabi.SelectTrigger, { "aria-label": "Letter" }, () => h(wabi.SelectValue)),
            h(wabi.SelectContent, () => h(wabi.SelectItem, { value: "a" })),
          ]),
        ],
      })
