import { expect, test } from "@playwright/test"

test("the server renders values, recipes and closed overlays", async ({ request }, { project }) => {
  test.skip(project.name === "client")
  const html = await (await request.get("/")).text()
  expect(html).toMatch(/<main[^>]*>/)
  expect(html).toMatch(/<button[^>]*class="[^"]*bg-primary/)
  expect(html).toMatch(/<span[^>]*pointer-events-none truncate[^>]*>(<!--.*?-->)?Banana/)
  const content = html.match(/<div[^>]*role="dialog"[^>]*>/)![0]
  expect(content).toContain('data-state="closed"')
  expect(content).toContain("inert")
  expect(content).toContain("hidden")
})

for (const name of ["basics", "forms", "pickers", "overlays", "navigation", "sidebar"]) {
  test(`the server renders the ${name} page`, async ({ request }, { project }) => {
    test.skip(project.name === "client")
    const response = await request.get(`/?page=${name}`)
    expect(response.status()).toBe(200)
    expect(await response.text()).toContain("Wabi for Dioxus")
  })
}
