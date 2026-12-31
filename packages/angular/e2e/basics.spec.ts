import { expect, test } from "@playwright/test"
import { open } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await open(page, "basics") })
test.afterEach(() => expect(problems).toEqual([]))

test("data table selects rows, tracks select-all and announces", async ({ page }) => {
  const all = page.getByRole("checkbox", { name: "Select all rows" })
  const selected = page.getByTestId("selected")
  await page.getByRole("checkbox", { name: "Select row Ada" }).check()
  await expect(selected).toHaveText("1")
  await expect(page.getByTestId("row-1")).toHaveAttribute("data-state", "selected")
  await expect(page.getByText("1 row selected")).toBeAttached()
  expect(await all.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(true)
  await all.check()
  await expect(selected).toHaveText("1,2,3")
  await expect(all).toBeChecked()
  // A re-render caused by something else keeps the row marked.
  await page.getByRole("button", { name: "Name" }).click()
  await expect(page.getByRole("button", { name: "Name , sorted ascending" })).toBeVisible()
  await expect(page.getByTestId("row-1")).toHaveAttribute("data-state", "selected")
  await all.uncheck()
  await expect(selected).toHaveText("")
  await expect(page.getByTestId("row-1")).not.toHaveAttribute("data-state")
  await expect(page.getByText("No rows selected")).toBeAttached()
})

test("static markup keeps its semantics", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 2, name: "Plan" })).toBeVisible()
  await expect(page.getByRole("progressbar", { name: "Usage" })).toHaveAttribute("aria-valuenow", "30")
  await expect(page.getByRole("link", { name: "2", exact: true })).toHaveAttribute("aria-current", "page")
  await expect(page.getByRole("navigation", { name: "breadcrumb" }).getByText("Angular")).toHaveAttribute("aria-current", "page")
})
