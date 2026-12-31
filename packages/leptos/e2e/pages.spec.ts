import { expect, test } from "@playwright/test"
import { open, violations } from "./helpers"

for (const name of ["basics", "forms", "pickers", "overlays", "navigation", "sidebar"]) {
  test(`${name} page has no axe violations or console problems`, async ({ page }) => {
    const problems = await open(page, name)
    expect(await violations(page)).toEqual([])
    expect(problems).toEqual([])
  })
}
