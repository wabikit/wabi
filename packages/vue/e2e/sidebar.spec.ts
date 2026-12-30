import { expect, test } from "@playwright/test"
import { open, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await open(page, "sidebar") })
test.afterEach(() => expect(problems).toEqual([]))

test("collapses, remembers it, and offers tooltips and a flyout", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Toggle sidebar" }).last()
  const sidebar = page.getByRole("complementary", { name: "Sidebar" })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await trigger.click()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect.poll(async () => (await sidebar.boundingBox())!.width).toBe(52)
  await page.getByRole("link", { name: "Home" }).or(sidebar.locator("a[href='#home']")).first().hover()
  await expect(page.getByRole("tooltip")).toHaveCSS("opacity", "1")
  expect(await violations(page)).toEqual([])
  await sidebar.locator("summary").first().hover()
  await expect(page.getByRole("link", { name: "Team" })).toBeInViewport()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("link", { name: "Team" })).toBeHidden()

  await page.reload()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await page.getByLabel("Notes").press("ControlOrMeta+b")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await page.getByLabel("Notes").blur()
  await page.keyboard.press("ControlOrMeta+b")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
})

test("on mobile it is a modal panel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  const trigger = page.getByRole("main").getByRole("button", { name: "Toggle sidebar" })
  const panel = page.locator("aside")
  await expect(panel).toHaveAttribute("inert")
  await expect(panel).not.toBeInViewport()
  await trigger.click()
  await expect(page.getByRole("dialog", { name: "Sidebar" })).toBeFocused()
  await expect(panel).toBeInViewport()
  await expect(page.locator("main")).toHaveAttribute("inert")
  expect(await violations(page)).toEqual([])
  await page.keyboard.press("Escape")
  await expect(panel).toHaveAttribute("inert")
  await expect(trigger).toBeFocused()
})
