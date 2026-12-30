import type { Machine, MachineSchema, Service } from "@zag-js/core"
import { normalizeProps, useMachine } from "@zag-js/vue"
import { computed, useId } from "vue"

/** Runs a Zag machine and returns its reactive API. `id` falls back to useId(). */
export function useZag<T extends MachineSchema, Api>(
  machine: Machine<T>,
  connect: (service: Service<T>, normalize: typeof normalizeProps) => Api,
  props: () => Partial<T["props"]>,
) {
  const uid = useId()
  const service = useMachine(
    machine,
    computed(() => {
      const current = props() as { id?: string }
      return { ...current, id: current.id ?? uid }
    }) as any,
  ) as Service<T>
  return { service, api: computed(() => connect(service, normalizeProps)) }
}

/**
 * A Boolean prop that stays undefined when absent. Vue would cast it to false,
 * which makes a machine controlled (and stuck).
 */
export const optionalBoolean = { type: Boolean, default: undefined }

/** Props shared by everything that opens. */
export const openProps = { id: String, open: optionalBoolean, defaultOpen: Boolean }
export const portalProp = { portal: { type: Boolean, default: true } }
export const openEmits = { "update:open": (_open: boolean) => true }

/**
 * For inputs whose text Zag writes to the DOM itself. The Vue adapter turns
 * their defaultValue into `value`, which Vue would restore on every render,
 * erasing what is being typed. Rendering the current text makes that a no-op.
 */
export function useTypedText() {
  let el: HTMLInputElement | null = null
  const setEl = (node: unknown) => { el = node as HTMLInputElement | null }
  return (attrs: object) => ({ ...attrs, ref: setEl, value: el ? el.value : (attrs as { value?: unknown }).value })
}
