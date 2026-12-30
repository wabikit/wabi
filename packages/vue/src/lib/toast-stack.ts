// Port of registry/components/_shared/toast_stack.js; test/toast-stack.test.ts
// checks that both give the same layout.
const PEEK_OFFSET = 16
const SCALE_STEP = 0.05

interface StackOptions { expanded: boolean; visibleCount: number; gap: number; placement: string }

/** Heights and results go front (newest) first. */
export function computeStack(heights: number[], { expanded, visibleCount, gap, placement }: StackOptions) {
  const sign = placement.startsWith("top") ? 1 : -1
  let cumulative = 0
  return heights.map((height, i) => {
    const y = expanded ? sign * (cumulative + gap * i) : sign * i * PEEK_OFFSET
    const scale = expanded ? 1 : Math.max(0, 1 - i * SCALE_STEP)
    if (expanded) cumulative += height
    return { y, scale, zIndex: heights.length - i, front: i === 0, hidden: !expanded && i >= visibleCount }
  })
}
