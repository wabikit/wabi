import { readdirSync, readFileSync } from "node:fs"
import { expect, test } from "@playwright/test"

test("every component in core exists here", () => {
  const read = (dir: string) => readdirSync(dir).map((file) => readFileSync(`${dir}/${file}`, "utf8")).join()
  const source = read("src/components")
  const recipes = readdirSync("../../core/recipes").map((file) => file.replace(".json", ""))
  expect(recipes.filter((name) => !new RegExp(`\\b${name}\\b`).test(source))).toEqual([])
})
