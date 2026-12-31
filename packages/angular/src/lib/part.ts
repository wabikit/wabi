import { computed, Directive, effect, ElementRef, forwardRef, inject, input, type Provider, type ProviderToken, type Type } from "@angular/core"
import { cn } from "./cn"
import { classes, type Recipe, type Selection } from "./recipe"
import { createSpread } from "./spread"
import type { Attrs } from "./zag"

/**
 * One element of a component: its recipe and the attributes of its behavior.
 * They are applied after the caller's listeners are attached, so those run first.
 */
@Directive({ host: { "[class]": "hostClass()" } })
export abstract class Part {
  /** Your classes win over the recipe. */
  readonly class = input<string | undefined>("")

  protected readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
  protected readonly hostClass = computed(() => cn(this.recipeClass(), this.callerClass()))
  private readonly spread = createSpread(this.element)

  constructor() {
    let first = true
    effect(() => {
      if (first) for (const [name, value] of Object.entries(this.defaults())) if (!this.element.hasAttribute(name)) this.element.setAttribute(name, value)
      first = false
      this.sync()
    })
  }

  protected recipe(): Recipe | undefined { return undefined }
  protected selection(): Selection<Recipe> { return {} }
  protected recipeClass(): string {
    const recipe = this.recipe()
    return recipe ? classes(recipe, this.selection()) : ""
  }
  /** Parts that put the caller's classes on an inner element return "". */
  protected callerClass(): string | undefined { return this.class() }
  /** Attributes the caller can override. */
  protected defaults(): Record<string, string> { return {} }
  protected attrs(): object { return {} }
  protected sync() { this.spread(this.attrs() as Attrs) }
}

/** Lets parts inject `token` whichever component is their root. */
export const provideRoot = <T>(token: ProviderToken<T>, type: () => Type<T>): Provider => ({ provide: token, useExisting: forwardRef(type) })

/** Injects the root of a component and says which one is missing. */
export function injectRoot<T>(token: ProviderToken<T>, root: string, skipSelf = false): T {
  const value = inject(token, { optional: true, skipSelf })
  if (!value) throw new Error(`[wabi] This part must be used inside ${root}`)
  return value
}
