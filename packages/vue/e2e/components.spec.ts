import { expect, test } from "@playwright/test"
import { expectClickThrough, expectClosed, open, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await open(page, "home") })
test.afterEach(() => expect(problems).toEqual([]))

test("button gets theme colors from Tailwind", async ({ page }) => {
  const button = page.getByRole("button", { name: "primary", exact: true })
  const background = () => button.evaluate((el) => getComputedStyle(el).backgroundColor)
  const before = await background()
  expect(before).not.toBe("rgba(0, 0, 0, 0)")
  await page.getByRole("button", { name: "Rose" }).click()
  await expect.poll(background).not.toBe(before)
})

test("page has no axe violations", async ({ page }) => {
  expect(await violations(page)).toEqual([])
})

test("dialog traps focus, closes on Escape and restores focus", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Open dialog" })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Edit profile" })
  await expect(dialog).toHaveCSS("opacity", "1")
  await expect(dialog).toHaveAccessibleDescription("Change your name.")
  expect(await violations(page)).toEqual([])
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab")
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true)
  }
  await page.keyboard.press("Escape")
  await expectClosed(dialog)
  await expect(trigger).toBeFocused()
})

test("dialog closes from Cancel and from the backdrop", async ({ page }) => {
  const dialog = page.getByRole("dialog", { name: "Edit profile" })
  await page.getByRole("button", { name: "Open dialog" }).click()
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expectClosed(dialog)
  await page.getByRole("button", { name: "Open dialog" }).click()
  // Zag only listens for outside clicks ~30ms after opening, so retry the click.
  await expect(async () => {
    await page.mouse.click(5, 5)
    await expect(dialog).toHaveAttribute("data-state", "closed", { timeout: 200 })
  }).toPass()
  await expectClosed(dialog)
})

test("alert dialog works with v-model:open", async ({ page }) => {
  const state = page.getByTestId("alert-open")
  await expect(state).toHaveText("false")
  await page.getByRole("button", { name: "Delete account" }).click()
  const dialog = page.getByRole("alertdialog", { name: "Delete account" })
  await expect(dialog).toHaveAttribute("data-state", "open")
  await expect(state).toHaveText("true")
  await dialog.getByRole("button", { name: "Delete" }).click()
  await expectClosed(dialog)
  await expect(state).toHaveText("false")
})

test("select works with the keyboard, skips disabled items and submits", async ({ page }) => {
  const trigger = page.getByRole("combobox", { name: "Fruit" })
  await expect(trigger).toHaveText("Pick a fruit")
  await page.getByRole("button", { name: "Submit" }).click()
  await expect(page.getByTestId("submitted")).toHaveText('[["fruit",""]]')

  await trigger.focus()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("listbox", { name: "Fruit" })).toBeVisible()
  await expect(page.getByRole("option", { name: "Apple" })).toHaveAttribute("data-highlighted", "")
  expect(await violations(page)).toEqual([])
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("option", { name: "Cherry" })).toHaveAttribute("data-highlighted", "")
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveText("Cherry")
  await expectClickThrough(page.locator("[role=listbox]"))
  await expect(trigger).toBeFocused()
  await page.getByRole("button", { name: "Submit" }).click()
  await expect(page.getByTestId("submitted")).toHaveText('[["fruit","cherry"]]')
})

test("select works with the mouse and follows v-model", async ({ page }) => {
  const trigger = page.getByRole("combobox", { name: "Fruit" })
  await trigger.click()
  await page.getByRole("option", { name: "Cherry" }).click()
  await expect(trigger).toHaveText("Cherry")
  await page.getByRole("button", { name: "Set apple" }).click()
  await expect(trigger).toHaveText("Apple")
  await page.getByRole("button", { name: "Submit" }).click()
  await expect(page.getByTestId("submitted")).toHaveText('[["fruit","apple"]]')
})
