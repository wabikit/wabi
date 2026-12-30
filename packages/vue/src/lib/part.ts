import {
  defineComponent, h, mergeProps, type Component,
  type ComponentObjectPropsOptions, type EmitsToProps, type ExtractPropTypes, type ExtractPublicPropTypes,
  type IntrinsicElementAttributes, type ObjectEmitsOptions, type VNode, type VNodeChild,
} from "vue"
import { cn } from "./cn"
import { classes, type Recipe, type Selection } from "./recipe"

type Tag = keyof IntrinsicElementAttributes
type Attrs = Record<string, unknown>
export type NoVariants = { base: string; variants: {}; defaults: {} }

/** Renders another tag or component instead, e.g. <DialogTrigger :as="Button">. */
interface AsProp { as?: string | Component }
/** Props of the `as` component pass through as attributes. */
type AsTargetProps = { appearance?: string; size?: string }

export type PartComponent<P, T extends Tag> = new () => {
  $props: P & AsProp & Omit<IntrinsicElementAttributes[T], keyof P> & Omit<AsTargetProps, keyof P>
  $slots: { default?: (scope: any) => any }
}

export interface Rendered {
  /** Win over the caller's attributes; event handlers run after the caller's. */
  attrs?: object
  /** Extra classes, between the recipe and the caller's. */
  class?: unknown
  /** Replaces the default slot. */
  children?: VNodeChild
  tag?: string
  /** Attributes `setup` reads from `attrs` and puts on an inner element. */
  forwarded?: string[]
  wrap?: (el: VNode) => VNodeChild
}

interface SetupContext {
  attrs: Attrs
  emit: (event: any, ...args: any[]) => void
  expose: (exposed: Attrs) => void
}

interface PartOptions<R extends Recipe, P extends ComponentObjectPropsOptions, E extends ObjectEmitsOptions> {
  recipe?: R
  props?: P
  emits?: E
  /** Attributes the caller can override. */
  defaults?: Attrs
  setup?: (props: ExtractPropTypes<P>, context: SetupContext) => (slot: (scope?: unknown) => VNodeChild) => Rendered
}

/**
 * Merges attributes like Vue's mergeProps (handlers are chained, not replaced),
 * except that `undefined` never erases an earlier value.
 */
export function mergeAttrs(...sources: (object | undefined)[]): Attrs {
  return mergeProps(
    ...sources.map((s) => Object.fromEntries(Object.entries(s ?? {}).filter(([, value]) => value !== undefined))),
  )
}

/** One element of a component: an element, its recipe and the behavior from `setup`. */
export function part<
  T extends Tag,
  R extends Recipe = NoVariants,
  P extends ComponentObjectPropsOptions = {},
  E extends ObjectEmitsOptions = {},
>(name: string, tag: T, options: PartOptions<R, P, E> = {}) {
  const { recipe, props, emits, defaults, setup } = options
  const variants = Object.keys(recipe?.variants ?? {})

  const component = defineComponent({
    name: `Wabi${name}`,
    inheritAttrs: false,
    props: { ...Object.fromEntries(variants.map((key) => [key, String])), ...props, as: null } as any,
    emits: emits as any,
    setup(own: any, { attrs, emit, expose, slots }: any) {
      const render = setup?.(own, { attrs, emit: emit as SetupContext["emit"], expose })
      return () => {
        const slot = (scope?: unknown) => slots.default?.(scope)
        const out = render?.(slot) ?? {}
        const outer = out.forwarded
          ? Object.fromEntries(Object.entries(attrs).filter(([key]) => !out.forwarded!.includes(key)))
          : attrs
        const type = own.as ?? out.tag ?? tag
        const children: any = out.children === undefined ? slot() : out.children
        const el = h(
          type,
          {
            ...mergeAttrs(defaults, outer, out.attrs),
            class: cn(recipe && classes(recipe, own), out.class, outer.class),
          },
          typeof type === "string" ? children : { default: () => children },
        )
        return out.wrap ? out.wrap(el) : el
      }
    },
  })
  return component as unknown as PartComponent<ExtractPublicPropTypes<P> & Selection<R> & EmitsToProps<E>, T>
}
