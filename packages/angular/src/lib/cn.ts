import { twMerge } from "tailwind-merge"

/** Joins classes; later Tailwind utilities win. */
export const cn = (...classes: (string | null | undefined | false)[]): string => twMerge(classes)
