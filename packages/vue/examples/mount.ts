import { createApp, type App, type Component } from "vue"

// One chunk per example, loaded only by the page that shows it.
const examples = import.meta.glob<Component>("./*/*.vue", { import: "default" })

/** Mounts examples/<id>.vue, e.g. "dialog/basic". Used by the docs site. */
export async function mount(el: HTMLElement, id: string): Promise<App> {
  const load = examples[`./${id}.vue`]
  if (!load) throw new Error(`[wabi] There is no example "${id}"`)
  const app = createApp(await load())
  // Each example is its own app: without a prefix their useId() values repeat.
  app.config.idPrefix = id.replace("/", "-")
  app.mount(el)
  return app
}
