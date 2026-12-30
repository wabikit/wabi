import { Controller } from "@hotwired/stimulus"

// The home page's two choices: the framework (whose code is shown and where the
// links go) and the look of the live components. Both are remembered.
export default class extends Controller {
  static targets = ["code", "frameworkButton", "link", "themeButton", "modeButton", "theme", "mode"]

  connect() {
    const framework = localStorage.getItem("wabi-framework")
    if (this.frameworkButtonTargets.some((button) => button.value === framework)) this.showFramework(framework)
    const theme = localStorage.getItem("wabi-theme")
    if (this.themeButtonTargets.some((button) => button.value === theme)) this.showTheme(theme)
    const mode = localStorage.getItem("wabi-mode")
    if (mode === "dark" || mode === "light") this.showMode(mode)
  }

  chooseFramework({ currentTarget: { value } }) {
    localStorage.setItem("wabi-framework", value)
    this.showFramework(value)
  }

  chooseTheme({ currentTarget: { value } }) {
    localStorage.setItem("wabi-theme", value)
    this.showTheme(value)
  }

  chooseMode({ currentTarget: { value } }) {
    localStorage.setItem("wabi-mode", value)
    this.showMode(value)
  }

  showFramework(value) {
    this.press(this.frameworkButtonTargets, value)
    this.codeTargets.forEach((code) => { code.hidden = code.dataset.framework !== value })
    this.linkTargets.forEach((link) => { link.href = link.dataset[value] })
  }

  showTheme(value) {
    this.press(this.themeButtonTargets, value)
    this.themeTargets.forEach((frame) => { frame.dataset.theme = value })
  }

  showMode(value) {
    this.press(this.modeButtonTargets, value)
    this.modeTargets.forEach((frame) => { frame.dataset.mode = value })
  }

  press(buttons, value) {
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.value === value)))
  }
}
