import { Controller } from "@hotwired/stimulus"

// Mounts one Vue example. The bundle is loaded the first time a page needs it.
export default class extends Controller {
  static values = { id: String, src: String }

  async connect() {
    try {
      const { mount } = await import(this.srcValue)
      if (!this.element.isConnected || this.app) return
      const root = document.createElement("div")
      this.element.replaceChildren(root)
      this.app = await mount(root, this.idValue)
      if (!this.element.isConnected) this.disconnect()
    } catch (error) {
      this.element.textContent = "This example could not be loaded. The Code tab still has its source."
      console.error("[site--vue-example]", error)
    }
  }

  disconnect() {
    this.app?.unmount()
    this.app = undefined
  }
}
