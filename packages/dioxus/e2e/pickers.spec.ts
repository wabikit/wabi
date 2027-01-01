import { expect, test, type Page } from "@playwright/test"
import { expectClickThrough, expectClosed, open, violations } from "./helpers"

let problems: string[] = []
test.beforeEach(async ({ page }) => { problems = await open(page, "pickers") })
test.afterEach(() => expect(problems).toEqual([]))

const model = async (page: Page) => JSON.parse((await page.getByTestId("model").textContent())!)
const submit = async (page: Page) => {
  await page.getByRole("button", { name: "Submit" }).click()
  await expect(page.getByTestId("submitted")).not.toBeEmpty()
  return JSON.parse((await page.getByTestId("submitted").textContent())!) as [string, string][]
}

test("a key pressed before the next frame sees the latest state", async ({ page }) => {
  const input = page.getByRole("combobox", { name: "Country" })
  await input.click()
  await input.pressSequentially("cos")
  await expect(page.getByRole("option")).toHaveText(["Costa Rica"])
  const prevented = await page.evaluate(async () => {
    const input = document.activeElement as HTMLInputElement
    const press = async (key: string) => {
      const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
      input.dispatchEvent(event)
      for (let i = 0; i < 10; i++) await Promise.resolve()
      return event.defaultPrevented
    }
    await press("ArrowDown")
    return press("Enter")
  })
  // Otherwise the browser would submit the form.
  expect(prevented).toBe(true)
  await expect(input).toHaveValue("Costa Rica")
})

test("combobox filters, selects with the keyboard and submits", async ({ page }) => {
  const input = page.getByRole("combobox", { name: "Country" })
  await input.click()
  await input.pressSequentially("co")
  await expect(page.getByRole("option")).toHaveText(["Colombia", "Costa Rica", "Mexico"])
  expect(await violations(page)).toEqual([])
  await input.pressSequentially("s")
  await expect(page.getByRole("option")).toHaveText(["Costa Rica"])
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(input).toHaveValue("Costa Rica")
  await expectClosed(page.getByRole("listbox"))
  await expectClickThrough(page.getByRole("listbox"))
  expect((await submit(page))[0]).toEqual(["country", "cr"])
  await page.getByRole("button", { name: "Toggle options" }).click()
  await expect(page.getByRole("option")).toHaveCount(4)
})

test("combobox shows no empty box when nothing matches", async ({ page }) => {
  const input = page.getByRole("combobox", { name: "Country" })
  await input.click()
  await input.pressSequentially("zzz")
  await expect(page.getByRole("option")).toHaveCount(0)
  await expectClosed(page.locator("ul[data-scope=combobox]"))
})

test("date picker picks a day, respects min and submits ISO dates", async ({ page }) => {
  const field = page.getByRole("textbox", { name: "Day" })
  await expect(field).toHaveValue("03/10/2026")
  await page.getByRole("button", { name: "Open calendar" }).first().click()
  const calendar = page.locator("[data-part=content][data-state=open]")
  await expect(calendar).toBeVisible()
  expect(await violations(page)).toEqual([])
  await expect(calendar.locator("[data-part=table-cell-trigger][data-value='2026-03-02']")).toHaveAttribute("data-disabled", "")
  await calendar.locator("[data-part=table-cell-trigger][data-value='2026-03-20']").click()
  await expect(field).toHaveValue("03/20/2026")
  await field.fill("04/02/2026")
  await field.press("Enter")
  await expect.poll(async () => (await model(page)).day).toBe("2026-04-02")
  expect((await submit(page)).slice(1, 5)).toEqual([
    ["day", "2026-04-02"], ["trip[start]", "2026-03-10"], ["trip[end]", "2026-03-12"], ["inline", "2026-05-05"],
  ])
})

test("date range and month view", async ({ page }) => {
  await page.getByRole("button", { name: "Open calendar" }).nth(1).click()
  const calendar = page.locator("[data-part=content][data-state=open]")
  await calendar.getByRole("button", { name: /March 2026/ }).first().click()
  await calendar.getByRole("button", { name: /May/ }).click()
  await calendar.locator("[data-part=table-cell-trigger][data-value='2026-05-04']").click()
  await calendar.locator("[data-part=table-cell-trigger][data-value='2026-05-08']").click()
  await expect.poll(async () => (await model(page)).trip).toEqual(["2026-05-04", "2026-05-08"])
  await expect(page.getByRole("textbox", { name: "Trip" })).toHaveValue("05/04/2026 – 05/08/2026")
})

test("color picker", async ({ page }) => {
  const trigger = page.getByRole("button", { name: /Color.*rgba\(255, 0, 0, 1\)/ })
  await trigger.click()
  await page.getByRole("button", { name: /select #00ff00/i }).click()
  await expect.poll(async () => (await model(page)).color).toBe("rgba(0, 255, 0, 1)")
  expect(await violations(page)).toEqual([])
  const hue = page.getByRole("slider", { name: /hue/i })
  // Pure green: thumb on the area's top right corner; and the track is visible.
  const area = (await page.locator("[data-part=area]").boundingBox())!
  const thumb = (await page.locator("[data-part=area-thumb]").boundingBox())!
  expect(Math.round(thumb.x + thumb.width / 2 - area.x - area.width)).toBe(0)
  expect(Math.round(thumb.y + thumb.height / 2 - area.y)).toBe(0)
  expect((await page.locator("[data-part=channel-slider-track]").boundingBox())!.height).toBe(12)
  await hue.focus()
  await page.keyboard.press("ArrowRight")
  await expect.poll(async () => (await model(page)).color).not.toBe("rgba(0, 255, 0, 1)")
  // Zag rewrites the field one frame after the color changes; no one types that fast.
  const settle = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
  await settle()
  // Black has no hue of its own; the slider must move anyway.
  await page.getByLabel("Hex").fill("#000000")
  await page.getByLabel("Hex").press("Enter")
  await expect.poll(async () => (await model(page)).color).toBe("rgba(0, 0, 0, 1)")
  const before = Number(await hue.getAttribute("aria-valuenow"))
  await hue.focus()
  await page.keyboard.press("ArrowRight")
  await expect(hue).toHaveAttribute("aria-valuenow", String(before + 1))
  await settle()
  await page.getByLabel("Hex").fill("#0000ff")
  await page.getByLabel("Hex").press("Enter")
  await expect.poll(async () => (await model(page)).color).toBe("rgba(0, 0, 255, 1)")
})

test("file upload adds, submits and removes files", async ({ page }) => {
  const chooser = page.waitForEvent("filechooser")
  await page.getByRole("button", { name: "Choose files" }).click()
  await (await chooser).setFiles([
    { name: "a.txt", mimeType: "text/plain", buffer: Buffer.alloc(2048) }, { name: "b.txt", mimeType: "text/plain", buffer: Buffer.from("b") },
  ])
  await expect(page.getByText("2.0 KB")).toBeVisible()
  expect((await submit(page)).filter(([k]) => k === "docs[]")).toEqual([["docs[]", "a.txt"], ["docs[]", "b.txt"]])
  await page.getByRole("button", { name: "Remove a.txt" }).click()
  await expect.poll(async () => (await model(page)).files).toEqual(["b.txt"])
})

test("the drop area opens one file dialog and reports rejected files", async ({ page }) => {
  let dialogs = 0
  page.on("filechooser", () => dialogs++)
  await page.getByRole("button", { name: "Choose files" }).click()
  await page.waitForTimeout(300)
  expect(dialogs).toBe(1)
  await page.locator("input[type=file]").setInputFiles([{ name: "a.pdf", mimeType: "application/pdf", buffer: Buffer.from("a") }])
  await expect.poll(async () => (await model(page)).rejected).toBe("a.pdf:FILE_INVALID_TYPE")
})
