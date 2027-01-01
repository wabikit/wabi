import { expect, test } from "@playwright/test"
import { open, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await open(page, "navigation") })
test.afterEach(() => expect(problems).toEqual([]))

test("navigation menu opens under its trigger and stays in the viewport", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Products" })
  await trigger.click()
  const link = page.getByRole("link", { name: "Wabi", exact: true })
  await expect(link).toBeInViewport()
  const panel = page.locator("#main > [data-part=content]")
  const [t, p] = [(await trigger.boundingBox())!, (await panel.boundingBox())!]
  expect(Math.round(p.y - (t.y + t.height))).toBe(6)
  expect(await violations(page)).toEqual([])
  await page.keyboard.press("Escape")
  await expect(panel).toHaveAttribute("data-state", "closed")
})

test("accordion and collapsible", async ({ page }) => {
  const second = page.getByRole("button", { name: "Second" })
  await expect(page.getByRole("heading", { level: 2, name: "Second" })).toBeVisible()
  await expect(page.getByText("First body")).toBeVisible()
  await second.press("Enter")
  await expect(second).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByRole("button", { name: "First" })).toHaveAttribute("aria-expanded", "false")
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
})

test("tree selects, expands and checks with the keyboard", async ({ page }) => {
  const state = page.getByTestId("tree")
  const files = page.getByRole("tree", { name: "Files", exact: true })
  await files.getByRole("button", { name: "src" }).focus()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(state).toHaveText("index|")

  const picks = page.getByRole("tree", { name: "Pick files" })
  await picks.getByRole("treeitem", { name: "index.ts" }).last().focus()
  await page.keyboard.press("Space")
  await expect(state).toHaveText("index|index")
  await expect(picks.getByRole("treeitem", { name: "src" }).first()).toHaveAttribute("aria-checked", "mixed")
  await picks.locator("[data-part=node-checkbox]").first().click()
  await expect(state).toHaveText(/\|index,cn$/)
})

test("carousel moves and announces", async ({ page }) => {
  const carousel = page.getByRole("region", { name: "Photos" })
  await carousel.getByRole("button", { name: /next/i }).click()
  await expect(page.getByText("Slide 2 of 3")).toBeAttached()
  await expect(page.getByTestId("nav-state")).toHaveText(/^1 /)
  await expect(carousel.getByText("Slide 2", { exact: true })).toBeInViewport({ ratio: 0.9 })
  await page.waitForTimeout(300)
  await expect(page.getByTestId("nav-state")).toHaveText(/^1 /)
})

test("splitter resizes with the keyboard within its limits", async ({ page }) => {
  const handle = page.getByRole("separator", { name: "Resize panels" })
  await handle.focus()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByTestId("nav-state")).not.toHaveText(/ 50,50$/)
  await page.keyboard.press("Home")
  await expect(page.getByTestId("nav-state")).toHaveText(/ 20,80$/)
  const left = await page.getByText("Left", { exact: true }).boundingBox()
  const right = await page.getByText("Right", { exact: true }).boundingBox()
  expect(left!.width / right!.width).toBeCloseTo(0.25, 1)
})
