import { normalizeClass } from "vue"
import { twMerge } from "tailwind-merge"

/** Joins classes (any Vue class value); later Tailwind utilities win. */
export function cn(...classes: unknown[]): string | undefined {
  return twMerge(normalizeClass(classes)) || undefined
}
