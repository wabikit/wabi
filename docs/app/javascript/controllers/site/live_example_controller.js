import { Controller } from "@hotwired/stimulus"

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Mounts one Vue, Angular or Leptos example. The page preloads the scripts; if the server fails
// to send one, the import is tried again.
export default class extends Controller {
  static values = { id: String, src: String }

  async connect() {
    for (let attempt = 0; ; attempt++) {
      try {
        return await this.mount(attempt)
      } catch (error) {
        if (attempt < 3) {
          await wait(500 * 2 ** attempt)
          if (!this.element.isConnected || this.app) return
          continue
        }
        this.element.textContent = "This example could not be loaded. The Code tab still has its source."
        console.error("[site--live-example]", error)
        return
      }
    }
  }

  async mount(attempt) {
    // A new URL, because a browser may remember that the first one failed.
    const { mount } = await import(attempt ? `${this.srcValue}&retry=${attempt}` : this.srcValue)
    if (!this.element.isConnected || this.app) return
    const root = document.createElement("div")
    this.element.replaceChildren(root)
    this.app = await mount(root, this.idValue)
    if (!this.element.isConnected) this.disconnect()
  }

  disconnect() {
    this.app?.unmount()
    this.app = undefined
  }
}
