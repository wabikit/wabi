import { expect, test } from "@playwright/test"
import { openHome, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await openHome(page) })
test.afterEach(() => expect(problems).toEqual([]))

test("accordion and collapsible", async ({ page }) => {
  const second = page.getByRole("button", { name: "Second", exact: true })
  await expect(page.getByRole("heading", { level: 2, name: "Second" })).toBeVisible()
  await expect(page.getByText("First body")).toBeVisible()
  await second.press("Enter")
  await expect(second).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByRole("button", { name: "First", exact: true })).toHaveAttribute("aria-expanded", "false")
  const height = (text: string) => page.getByText(text).evaluate((el) => (el.closest("[data-state]") as HTMLElement).offsetHeight)
  await expect.poll(() => height("First body")).toBe(0)
  await expect.poll(() => height("Second body")).toBeGreaterThan(10)
  await second.click()
  await expect(second).toHaveAttribute("aria-expanded", "false")

  await expect.poll(() => height("Hidden body")).toBe(0)
  await page.getByRole("button", { name: "More details" }).click()
  await expect.poll(() => height("Hidden body")).toBeGreaterThan(10)
})

test("tabs skip disabled ones", async ({ page }) => {
  await page.getByRole("tab", { name: "One" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("tab", { name: "Two" })).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("tabpanel")).toHaveText("Panel two")
  await page.getByRole("button", { name: "First tab" }).click()
  await expect(page.getByRole("tabpanel")).toHaveText("Panel one")
})

test("toasts stack, wait while hovered, expire and dismiss", async ({ page }) => {
  const region = page.getByRole("region", { name: "Notifications" })
  const toasts = region.getByRole("listitem")
  await page.getByRole("button", { name: "Short toast" }).click()
  await expect(toasts).toHaveCSS("opacity", "1")
  await expect(toasts).toBeInViewport()
  // Hover first: the check can outlast the toast on a slow machine.
  await toasts.hover()
  expect(await violations(page)).toEqual([])
  await page.waitForTimeout(1200)
  await expect(toasts).toHaveCount(1)
  await page.mouse.move(5, 5)
  await expect(toasts).toHaveCount(0)

  for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "Sticky toast" }).click()
  await expect(toasts).toHaveCount(4)
  await expect(toasts.first()).toHaveCSS("opacity", "0")
  await toasts.last().hover()
  await expect(toasts.first()).toHaveCSS("opacity", "1")
  await toasts.last().getByRole("button", { name: "Dismiss" }).click()
  await expect(toasts).toHaveCount(3)
})

test("a toast can be swiped away", async ({ page }) => {
  await page.getByRole("button", { name: "Sticky toast" }).click()
  const toast = page.getByRole("listitem").filter({ hasText: "Sticky" })
  await expect(toast).toHaveCSS("opacity", "1")
  const box = (await toast.boundingBox())!
  await page.mouse.move(box.x + 20, box.y + 20)
  await page.mouse.down()
  await page.mouse.move(box.x + 60, box.y + 20)
  await page.mouse.up()
  await expect(toast).toHaveCount(1)
  // Selected text would turn the next swipe into a native drag.
  expect(await page.evaluate(() => String(getSelection()))).toBe("")
  await page.mouse.move(box.x + 20, box.y + 20)
  await page.mouse.down()
  await page.mouse.move(box.x + 140, box.y + 20, { steps: 4 })
  await page.mouse.up()
  await expect(toast).toHaveCount(0)
})
