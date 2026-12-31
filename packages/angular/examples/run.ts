import { APP_ID } from "@angular/core"
import { createApplication } from "@angular/platform-browser"
import { examples } from "./index"

export async function run(el: HTMLElement, id: string): Promise<{ unmount(): void }> {
  const load = examples[id]
  if (!load) throw new Error(`[wabi] There is no example "${id}"`)
  const { default: component } = await load()
  // Each example is its own app: with the same APP_ID their generated ids repeat.
  const app = await createApplication({ providers: [{ provide: APP_ID, useValue: id.replace("/", "-") }] })
  app.bootstrap(component, el)
  return { unmount: () => app.destroy() }
}
