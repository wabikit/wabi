import { Controller } from "@hotwired/stimulus"

// Closes the framework menu with Escape or a click outside. <details> does the rest.
export default class extends Controller {
  connect() {
    this.onClick = (event) => {
      if (!this.element.contains(event.target)) this.element.open = false
    }
    this.onKey = (event) => {
      if (event.key !== "Escape" || !this.element.open) return
      this.element.open = false
      this.element.querySelector("summary").focus()
    }
    document.addEventListener("click", this.onClick)
    this.element.addEventListener("keydown", this.onKey)
  }

  disconnect() {
    document.removeEventListener("click", this.onClick)
    this.element.removeEventListener("keydown", this.onKey)
  }
}
