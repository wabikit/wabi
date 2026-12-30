import { expect, test } from "@playwright/test"

test("hydrates server markup without mismatches and moves the overlay to <body>", async ({ page }) => {
  const problems: string[] = []
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()))
  page.on("pageerror", (e) => problems.push(String(e)))
  const response = await page.goto("/hydration.html")
  expect(await response!.text()).toMatch(/role="dialog"[\s\S]*Welcome/)
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "true")

  const dialog = page.getByRole("dialog", { name: "Welcome" })
  await expect(dialog).toHaveAttribute("data-state", "open")
  await expect(page.locator("#app [role=dialog]")).toHaveCount(0)
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveAttribute("data-state", "closed")
  expect(problems).toEqual([])
})

for (const name of ["basics", "forms", "pickers", "overlays", "navigation", "sidebar"]) {
  test(`${name} page hydrates without mismatches`, async ({ page }) => {
    const problems: string[] = []
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()))
    page.on("pageerror", (e) => problems.push(String(e)))
    const response = await page.goto(`/hydration.html?page=${name}`)
    expect(await response!.text()).toContain("Wabi for Vue")
    await expect(page.locator("body")).toHaveAttribute("data-hydrated", "true")
    await page.waitForTimeout(200)
    expect(problems).toEqual([])
  })
}
