import { inject, provide, type InjectionKey } from "vue"

/** A provide/inject pair that fails loudly when a part is used outside its root. */
export function createContext<T>(root: string) {
  const key: InjectionKey<T> = Symbol(root)
  return {
    provide: (value: T) => provide(key, value),
    use(): T {
      const value = inject(key, null)
      if (value === null) throw new Error(`[wabi] This component must be used inside <${root}>`)
      return value
    },
  }
}
