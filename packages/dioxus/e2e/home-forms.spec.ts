import { expect, test } from "@playwright/test"
import { openHome, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await openHome(page) })
test.afterEach(() => expect(problems).toEqual([]))

test("the page has no accessibility problems and your classes win", async ({ page }) => {
  expect(await violations(page)).toEqual([])
  const link = page.getByRole("link", { name: "Tall link" })
  await expect(link).toHaveClass(/h-20/)
  await expect(link).not.toHaveClass(/h-11/)
  await expect(page.getByRole("button", { name: "outline", exact: true })).toHaveClass(/border/)
})

test("select: keyboard, disabled option and form value", async ({ page }) => {
  const trigger = page.getByRole("combobox", { name: "Fruit", exact: true })
  const values = page.getByTestId("values")
  const send = page.getByRole("button", { name: "Send" })
  await expect(trigger).toHaveText("Select an option")
  await send.click()
  await expect(values).toHaveText("|false|fruit=")
  await trigger.focus()
  await page.keyboard.press("Enter")
  const list = page.getByRole("listbox", { name: "Fruit", exact: true })
  await expect(list).toHaveAttribute("data-state", "open")
  await expect(list.getByRole("option", { name: "Cherry" })).toHaveAttribute("aria-disabled", "true")
  await expect(list).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(list.locator("[role=option][data-highlighted]")).toHaveText("Banana")
  expect(await violations(page)).toEqual([])
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveText("Banana")
  await expect(trigger).toBeFocused()
  // The closed list covers this label.
  await page.getByText("Accept the").click()
  await send.click()
  await expect(values).toHaveText("banana|true|fruit=banana&terms=1")
})

test("values change from both sides", async ({ page }) => {
  const trigger = page.getByRole("combobox", { name: "Model fruit" })
  const agree = page.getByRole("switch", { name: "Agree" })
  const state = page.getByTestId("forms")
  await expect(trigger).toHaveText("Banana")
  await trigger.click()
  await expect(page.getByTestId("inline").getByRole("listbox")).toBeVisible()
  await page.getByRole("listbox", { name: "Model fruit" }).getByRole("option", { name: "Apple" }).click()
  await expect(trigger).toHaveText("Apple")
  await expect(trigger).toBeFocused()
  await agree.focus()
  await page.keyboard.press("Space")
  await expect(agree).toBeChecked()
  await expect(state).toHaveText("apple|true")

  const toggle = page.getByRole("button", { name: "Toggle disabled" })
  await toggle.click()
  await expect(agree).toBeDisabled()
  await toggle.click()
  await expect(agree).toBeEnabled()

  await page.getByRole("button", { name: "Change from code" }).click()
  await expect(trigger).toHaveText("Kiwi")
  await expect(agree).not.toBeChecked()
  await expect(state).toHaveText("kiwi|false")
  await trigger.click()
  await expect(page.getByRole("listbox", { name: "Model fruit" }).getByRole("option")).toHaveText(["Kiwi"])
  await expect(page.getByRole("option", { name: "Kiwi" }).first()).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("listbox", { name: "Model fruit" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()

  const terms = page.getByRole("checkbox", { name: "Accept the terms" })
  await expect(terms).toHaveJSProperty("indeterminate", true)
  await terms.press("Space")
  await expect(terms).toBeChecked()
})

test("the text field is two-way", async ({ page }) => {
  await page.locator("main").getByRole("textbox", { name: "Name" }).fill("Grace")
  await expect(page.getByTestId("name")).toHaveText("Grace")
})

test("a text area is two-way too", async ({ page }) => {
  const notes = page.getByRole("textbox", { name: "Notes" })
  await expect(notes).toHaveValue("Some <b> & notes")
  await notes.fill("Other")
  await expect(page.getByTestId("notes")).toHaveText("Other")
})

test("a checkbox without content is named by aria-label", async ({ page }) => {
  await expect(page.getByRole("checkbox", { name: "No visible label" })).toBeChecked()
})
