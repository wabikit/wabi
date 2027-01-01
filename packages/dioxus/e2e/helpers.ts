import AxeBuilder from "@axe-core/playwright"
import { expect, type Locator, type Page } from "@playwright/test"

export const violations = async (page: Page) =>
  (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()).violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ")}`,
  )

// Closed content stays in the DOM (inert) so it can fade out, and Playwright's
// role queries still match inert elements.
export const expectClosed = async (overlay: Locator) => {
  await expect(overlay).toHaveAttribute("data-state", "closed")
  await expect(overlay).toHaveAttribute("inert")
  await expect(overlay).toHaveCSS("opacity", "0")
}

/** Opens a playground page and returns the console problems, collected until the test ends. */
export const open = async (page: Page, name: string) => {
  // Fades would make axe measure half-transparent colors.
  await page.emulateMedia({ reducedMotion: "reduce" })
  const problems: string[] = []
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()))
  page.on("pageerror", (e) => problems.push(String(e)))
  await page.goto(`/?page=${name}`)
  // The server's HTML is there before the page works.
  await expect(page.locator("html[data-ready]")).toBeAttached()
  await expect(page.getByRole("heading", { name: "Wabi for Dioxus" })).toBeVisible()
  return problems
}

/** What a click in the middle of a closed overlay would hit is the page, not the overlay. */
export const expectClickThrough = async (overlay: Locator) => {
  const part = await overlay.evaluate((el) => {
    const { x, y, width, height } = el.getBoundingClientRect()
    return document.elementFromPoint(x + width / 2, y + height / 2)?.getAttribute("data-part")
  })
  expect(part).not.toBe("positioner")
}

/** The home page starts with a dialog open, which hides the page behind it. */
export const openHome = async (page: Page) => {
  // Fades would make axe measure half-transparent colors.
  await page.emulateMedia({ reducedMotion: "reduce" })
  const problems: string[] = []
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()))
  page.on("pageerror", (e) => problems.push(String(e)))
  await page.goto("/")
  // The HTML of the server is there before the page works.
  await expect(page.locator("html[data-ready]")).toBeAttached()
  const destroy = page.getByRole("button", { name: "Destroy" })
  await expect(destroy).toBeFocused()
  await destroy.click()
  await expect(destroy).toHaveCount(0)
  await expect(page.getByRole("heading", { name: "Wabi for Dioxus" })).toBeVisible()
  return problems
}
