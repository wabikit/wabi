import { expect, test } from "@playwright/test"
import { expectClosed, openHome, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await openHome(page) })
test.afterEach(() => expect(problems).toEqual([]))

test("a dialog that starts open leaves nothing behind when destroyed", async ({ page }) => {
  await expect(page.getByTestId("temporary")).toHaveCount(0)
  await expect(page.locator("#main > [data-scope=dialog][data-part=backdrop]")).toHaveCount(3)
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden")
})

test("dialog: focus, two-way open, Escape and preventDefault", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Edit profile" })
  const dialog = page.getByRole("dialog", { name: "Edit profile" })
  await trigger.click()
  await expect(dialog).toHaveAttribute("data-state", "open")
  await expect(dialog.getByRole("textbox")).toBeFocused()
  await expect(dialog).toHaveAccessibleDescription("Change your name.")
  await expect(page.getByTestId("open")).toHaveText("true")
  expect(await violations(page)).toEqual([])
  await dialog.getByRole("button", { name: "Stay" }).click()
  await expect(dialog).toHaveAttribute("data-state", "open")
  await page.keyboard.press("Escape")
  await expectClosed(dialog)
  await expect(trigger).toBeFocused()
  await expect(page.getByTestId("open")).toHaveText("false")

  await page.getByRole("button", { name: "Open from outside" }).click()
  await expect(dialog).toHaveAttribute("data-state", "open")
  await dialog.getByRole("button", { name: "Save" }).click()
  await expectClosed(dialog)
})

test("alert dialog focuses Cancel and ignores outside clicks", async ({ page }) => {
  await page.getByRole("button", { name: "Delete" }).click()
  const dialog = page.getByRole("alertdialog", { name: "Are you sure?" })
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused()
  await page.waitForTimeout(100)
  await page.mouse.click(5, 5)
  await expect(dialog).toHaveAttribute("data-state", "open")
  await dialog.getByRole("button", { name: "Continue" }).click()
  await expect(dialog).toHaveAttribute("data-state", "open")
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expectClosed(dialog)
})

test("drawer slides out of view when closed", async ({ page }) => {
  const drawer = page.getByRole("dialog", { name: "Filters" })
  await page.getByRole("button", { name: "Open drawer" }).click()
  await expect(drawer).toBeInViewport()
  await expect.poll(async () => (await drawer.boundingBox())!.x).toBe(0)
  await drawer.getByRole("button", { name: "Close" }).click()
  await expect(drawer).toHaveAttribute("inert")
  await expect(drawer).not.toBeInViewport()
})

test("what changes inside an open dialog stays inside", async ({ page }) => {
  await page.getByRole("button", { name: "Edit profile" }).click()
  const dialog = page.getByRole("dialog", { name: "Edit profile" })
  await dialog.getByRole("button", { name: "Add line" }).click()
  await dialog.getByRole("button", { name: "Add line" }).click()
  await expect(dialog.getByText(/^Line/)).toHaveText(["Line 0", "Line 1"])
})
