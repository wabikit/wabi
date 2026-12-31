type Options = Readonly<Record<string, string>>

export interface Recipe {
  readonly base: string
  readonly variants: Readonly<Record<string, Options>>
  readonly defaults: Readonly<Record<string, string>>
}

export type Selection<R extends Recipe> = {
  [K in keyof R["variants"]]?: keyof R["variants"][K]
}

/** Resolves a core recipe to a class string, like Wabi::Variants in the gem. */
export function classes<R extends Recipe>(recipe: R, selection: Selection<R> = {}): string {
  const chosen = selection as Record<string, string | undefined>
  const parts = [recipe.base]
  for (const [key, options] of Object.entries(recipe.variants)) {
    const option = options[chosen[key] ?? recipe.defaults[key] ?? ""]
    if (option) parts.push(option)
  }
  return parts.filter(Boolean).join(" ")
}
