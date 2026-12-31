import { expect, test } from "@playwright/test"
// @ts-expect-error plain JS from the Rails registry
import { computeStack as original } from "../../../registry/components/_shared/toast_stack.js"
import { computeStack } from "../src/lib/toast-stack"

test("lays toasts out like the Rails component", () => {
  for (const placement of ["top_right", "bottom_left"]) {
    for (const expanded of [true, false]) {
      const options = { placement, expanded, visibleCount: 2, gap: 14 }
      expect(computeStack([80, 40, 120], options)).toEqual(original([80, 40, 120], options))
    }
  }
})
