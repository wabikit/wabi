import { expect, test } from "@playwright/test"
import { expectClosed, openHome, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await openHome(page) })
test.afterEach(() => expect(problems).toEqual([]))

test("a dialog that starts open leaves nothing behind when destroyed", async ({ page }) => {
  await expect(page.getByTestId("temporary")).toHaveCount(0)
  await expect(page.locator("body > [data-scope=dialog][data-part=backdrop]")).toHaveCount(3)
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

test("dropdown menu: items, checkbox, radio, submenu", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Open menu" })
  const log = page.getByTestId("log")
  const state = page.getByTestId("menu-state")
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitem", { name: "Edit" })).toHaveAttribute("data-highlighted", "")
  expect(await violations(page)).toEqual([])
  await page.keyboard.press("Enter")
  await expect(log).toHaveText("item:edit,edit")

  await trigger.click()
  await page.getByRole("menuitemcheckbox", { name: "Show grid" }).click()
  await expect(state).toHaveText("true light")
  await trigger.click()
  await expect(page.getByRole("menuitemcheckbox", { name: "Show grid" })).toBeChecked()
  await page.getByRole("menuitemradio", { name: "Dark mode" }).click()
  await expect(state).toHaveText("true dark")

  await trigger.click()
  await page.getByRole("menuitem", { name: "Share" }).hover()
  await page.getByRole("menuitem", { name: "Email" }).click()
  await expect(log).toHaveText("item:edit,edit,grid,dark,item:mail,mail")
  await expect(page.locator("[role=menu][data-state=open]")).toHaveCount(0)
})

test("submenu opens with the keyboard", async ({ page }) => {
  await page.getByRole("button", { name: "Open menu" }).focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitem", { name: "Edit" })).toHaveAttribute("data-highlighted", "")
  await expect(page.locator("[role=menu][data-state=open]")).toBeFocused()
  await page.keyboard.press("End")
  await expect(page.getByRole("menuitem", { name: "Share" })).toHaveAttribute("data-highlighted", "")
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("menuitem", { name: "Email" })).toHaveAttribute("data-highlighted", "")
  await expect(page.locator("[role=menu][data-state=open]", { hasNotText: "Share" })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByTestId("log")).toHaveText("item:mail,mail")
})

test("context menu opens at the pointer", async ({ page }) => {
  await page.getByText("Right click me").click({ button: "right" })
  await page.getByRole("menuitem", { name: "Copy" }).click()
  await expect(page.getByTestId("log")).toHaveText("copy")
})
