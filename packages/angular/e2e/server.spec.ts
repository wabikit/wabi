import { expect, test } from "@playwright/test"

test("the server renders values, recipes and closed overlays", async ({ request }, { project }) => {
  test.skip(project.name === "client")
  const html = await (await request.get("/")).text()
  expect(html).toMatch(/<main[^>]*>/)
  expect(html).toMatch(/<button[^>]*wabibutton[^>]*class="[^"]*bg-primary/i)
  expect(html).toMatch(/data-part="value-text"[^>]*>\s*Banana/)
  const content = html.match(/<div[^>]*wabidialogcontent[^>]*>/i)![0]
  expect(content).toContain('data-state="closed"')
  expect(content).toContain("inert")
  expect(content).toContain("hidden")
})
