import { expect, test, type Page } from "@playwright/test"
import { open } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await open(page, "forms") })
test.afterEach(() => expect(problems).toEqual([]))

const model = async (page: Page) => JSON.parse((await page.getByTestId("model").textContent())!)
const submit = async (page: Page) => {
  await page.getByRole("button", { name: "Submit" }).click()
  await expect(page.getByTestId("submitted")).not.toBeEmpty()
  return JSON.parse((await page.getByTestId("submitted").textContent())!) as [string, string][]
}

test("submits the initial values", async ({ page }) => {
  expect(await submit(page)).toEqual([
    ["email", ""], ["bio", ""], ["plan", "free"], ["volume", "30"], ["price[min]", "20"], ["price[max]", "60"],
    ["align", "left"], ["amount", "1.5"], ["weight", "12.5"], ["code", ""], ["stars", "2"], ["tags[]", "vue"],
  ])
})

test("input, checkbox, switch and radio", async ({ page }) => {
  await page.getByLabel("Email").fill("bad")
  await expect(page.getByRole("alert")).toHaveText("Invalid email")
  await page.getByRole("checkbox", { name: "Accept terms" }).focus()
  await page.keyboard.press("Space")
  await page.getByText("Wi-Fi").click()
  await expect(page.getByRole("switch", { name: "Wi-Fi" })).toBeChecked()
  await page.getByRole("radio", { name: "Free" }).focus()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("radio", { name: "Pro" })).toBeChecked()
  await page.getByLabel("Email").fill("a@b.co")
  await expect(page.getByRole("alert")).toHaveCount(0)
  expect(await model(page)).toMatchObject({ email: "a@b.co", terms: true, wifi: true, plan: "pro" })
  const data = Object.fromEntries(await submit(page))
  expect(data).toMatchObject({ email: "a@b.co", terms: "1", plan: "pro" })
  expect(data.wifi).toBeTruthy()
  await expect(page.getByRole("checkbox", { name: "Some" })).toHaveJSProperty("indeterminate", true)
})

test("sliders", async ({ page }) => {
  await page.getByRole("slider", { name: "Volume" }).focus()
  await page.keyboard.press("ArrowRight")
  await page.getByRole("slider", { name: "Maximum" }).focus()
  await page.keyboard.press("ArrowLeft")
  await expect.poll(async () => (await model(page)).range).toEqual([20, 59])
  expect((await model(page)).volume).toBe(31)
})

test("toggles", async ({ page }) => {
  const bold = page.getByRole("button", { name: "Bold" })
  await bold.click()
  await expect(bold).toHaveAttribute("aria-pressed", "true")
  await page.getByRole("radio", { name: "Right" }).click()
  await expect.poll(async () => (await model(page)).align).toEqual(["right"])
  expect((await model(page)).bold).toBe(true)
})

test("number input types decimals, steps and submits the number", async ({ page }) => {
  const input = page.getByRole("spinbutton", { name: "Amount" })
  await expect(input).toHaveValue("$1.50")
  await input.fill("")
  await input.pressSequentially("12.5")
  await expect(input).toHaveValue("12.5")
  await input.blur()
  await expect(input).toHaveValue("$12.50")
  await input.press("ArrowUp")
  await expect.poll(async () => (await model(page)).amount).toBe(13)
  expect(Object.fromEntries(await submit(page)).amount).toBe("13")
  await page.getByRole("button", { name: "Preset" }).click()
  await expect(input).toHaveValue("$7.00")
  await input.fill("")
  await expect.poll(async () => (await model(page)).amount).toBe(null)
})

test("number input reads and writes numbers of another locale", async ({ page }) => {
  const input = page.getByRole("spinbutton", { name: "Weight" })
  await expect(input).toHaveValue("12,5")
  await input.press("ArrowUp")
  await expect(input).toHaveValue("13,5")
  expect(Object.fromEntries(await submit(page)).weight).toBe("13.5")
  await page.getByRole("button", { name: "English" }).click()
  await expect(input).toHaveValue("13.5")
  expect(Object.fromEntries(await submit(page)).weight).toBe("13.5")
})

test("one-time code", async ({ page }) => {
  const digit = (n: number) => page.getByRole("textbox", { name: `Digit ${n} of 4` })
  await digit(1).click()
  await page.keyboard.type("1234")
  await expect.poll(async () => (await model(page)).code).toBe("1234")
  expect((await model(page)).complete).toBe("1234")
  await digit(2).focus()
  await page.keyboard.press("Backspace")
  await expect(digit(1)).toHaveValue("1")
  await expect(digit(4)).not.toHaveValue("1")
  await page.getByRole("button", { name: "Preset" }).click()
  await expect(digit(2)).toHaveValue("2")
  await expect(digit(3)).toHaveValue("")
})

test("rating and tags", async ({ page }) => {
  await page.getByRole("radio", { name: "4 stars" }).click()
  const input = page.getByRole("textbox", { name: "Tags" })
  await input.fill("rails")
  await input.press("Enter")
  await expect.poll(async () => (await model(page)).tags).toEqual(["vue", "rails"])
  expect((await model(page)).stars).toBe(4)
  await page.getByRole("button", { name: /delete.*vue/i }).click()
  await expect.poll(async () => (await model(page)).tags).toEqual(["rails"])
  expect((await submit(page)).filter(([k]) => k === "tags[]" || k === "stars")).toEqual([["stars", "4"], ["tags[]", "rails"]])
})

test("a collapsible inside a form does not submit it", async ({ page }) => {
  await page.getByRole("button", { name: "More fields" }).click()
  await expect(page.getByRole("button", { name: "More fields" })).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByTestId("submitted")).toBeEmpty()
})
