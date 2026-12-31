import { isPlatformBrowser } from "@angular/common"
import {
  APP_ID, afterNextRender, ApplicationRef, computed, DestroyRef, effect, ErrorHandler, inject, Injectable, Injector, PLATFORM_ID, signal, untracked, type Signal,
} from "@angular/core"
import {
  createScope, findTransition, getExitEnterStates, hasTag, INIT_STATE, MachineStatus, matchesState, resolveStateValue,
  type Machine, type MachineSchema, type Service,
} from "@zag-js/core"
import { createNormalizer, type PropTypes as ZagPropTypes } from "@zag-js/types"
import { callAll, compact, isEqual, isFunction, isString, toArray, warn } from "@zag-js/utils"

export type Attrs = Record<string, any>
export type PropTypes = ZagPropTypes<Attrs>

/** `createSpread` understands Zag's own names, so nothing is renamed here. */
export const normalizeProps = createNormalizer<PropTypes>((props) => props as Attrs)

/** Ids that come out the same on the server and in the browser. */
@Injectable({ providedIn: "root" })
export class IdGenerator {
  private readonly prefix = inject(APP_ID)
  private count = 0
  next = () => `wabi-${this.prefix}-${this.count++}`
}

/**
 * Renders in a microtask once a machine changes. Angular would wait for a timer or
 * a frame, and a key pressed before that would meet the previous render's handlers.
 */
@Injectable({ providedIn: "root" })
class Renderer {
  private readonly app = inject(ApplicationRef)
  private readonly errors = inject(ErrorHandler)
  private readonly inBrowser = isPlatformBrowser(inject(PLATFORM_ID))
  private scheduled = false

  schedule = () => {
    if (this.scheduled || !this.inBrowser) return
    this.scheduled = true
    queueMicrotask(() => {
      this.scheduled = false
      if (this.app.destroyed) return
      try {
        this.app.tick()
      } catch (error) {
        this.errors.handleError(error)
      }
    })
  }
}

export interface Zag<T extends MachineSchema, Api> {
  readonly api: Signal<Api>
  /** Only after the inputs are set: from ngOnInit, an effect or later. */
  readonly service: Service<T>
}

/**
 * Runs a Zag machine. Call it in a field initializer: `props` is first read once
 * the inputs are set, and the machine starts after the first render in the browser.
 */
export function injectZag<T extends MachineSchema, Api>(
  machine: Machine<T>,
  connect: (service: Service<T>, normalize: typeof normalizeProps) => Api,
  props: () => Partial<T["props"]>,
): Zag<T, Api> {
  const injector = inject(Injector)
  const id = inject(IdGenerator).next()
  let runtime: ReturnType<typeof createService<T>> | undefined
  const get = () => (runtime ??= untracked(() => createService(machine, () => ({ ...props(), id: (props() as Attrs)["id"] ?? id }) as Partial<T["props"]>, injector)))

  // `read` runs after overlays moved to their place in the `write` phase.
  afterNextRender({ read: () => get().start() })
  inject(DestroyRef).onDestroy(() => runtime?.stop())

  return {
    api: computed(() => connect(get().service, normalizeProps)),
    get service() { return get().service },
  }
}

/** The machine runtime, a port of @zag-js/vue's useMachine to signals. */
function createService<T extends MachineSchema>(machine: Machine<T>, userProps: () => Partial<T["props"]>, injector: Injector) {
  const scope = computed(() => {
    const { id, ids, getRootNode } = userProps() as any
    return createScope({ id, ids, getRootNode })
  })
  const props = computed(() => machine.props?.({ props: compact(userProps() as any), scope: scope() } as any) ?? userProps())
  const prop = (key: string) => (props() as Attrs)[key]
  const flush = (fn: () => void) => { afterNextRender(fn, { injector }) }
  const { schedule } = injector.get(Renderer)
  const inBrowser = isPlatformBrowser(injector.get(PLATFORM_ID))
  const track = (deps: (() => unknown)[], fn: () => void) => {
    // On the server the machine never starts and there is no document to act on.
    if (!inBrowser) return
    let previous = untracked(() => deps.map((dep) => dep()))
    effect(() => {
      const current = deps.map((dep) => dep())
      const changed = current.some((value, i) => !isEqual(previous[i], value))
      previous = current
      if (changed) untracked(fn)
    }, { injector })
  }

  const context: Attrs = (machine.context as any)?.({
    prop, bindable, flush,
    get scope() { return scope() },
    getContext: () => ctx, getComputed: () => derived, getRefs: () => refs, getEvent: () => getEvent(),
  }) ?? {}
  const ctx = {
    get: (key: string) => context[key]?.get(),
    set: (key: string, value: unknown) => {
      context[key]?.set(value)
      schedule()
    },
    initial: (key: string) => context[key]?.initial,
    hash: (key: string) => context[key]?.hash(context[key]?.get()),
  }
  const refValues: Attrs = (machine.refs as any)?.({ prop, context: ctx }) ?? {}
  const refs = { get: (key: string) => refValues[key], set: (key: string, value: unknown) => { refValues[key] = value } }

  let effects = new Map<string, () => void>()
  let transition: any = null
  let previousEvent: any = null
  let currentEvent: any = { type: "" }
  let status = MachineStatus.NotStarted
  let pending: any[] = []

  const getEvent = () => ({ ...currentEvent, current: () => currentEvent, previous: () => previousEvent })
  const getState = () => ({
    ...state,
    matches: (...values: any[]) => values.some((value) => matchesState(state.get() as string, value)),
    hasTag: (tag: any) => hasTag(machine, state.get() as any, tag),
  })
  const derived = (key: string): unknown =>
    (machine.computed as Attrs)[key]({ context: ctx, event: getEvent(), prop, refs, get scope() { return scope() }, computed: derived })
  const params = (): any => ({
    state: getState(), context: ctx, event: getEvent(), prop, send, action, guard, track, refs, computed: derived, flush, choose,
    get scope() { return scope() },
  })

  const lookup = (kind: "actions" | "guards" | "effects", key: string) => {
    const fn = (machine.implementations as Attrs | undefined)?.[kind]?.[key]
    if (!fn) warn(`[zag-js] No implementation found in ${kind} for "${key}"`)
    return fn
  }
  const names = (keys: any): string[] => (isFunction(keys) ? keys(params()) : keys) ?? []
  const action = (keys: any) => { for (const fn of names(keys).map((key) => lookup("actions", key))) fn?.(params()) }
  const guard = (key: any) => (isFunction(key) ? key(params()) : lookup("guards", key)?.(params()))
  const run = (keys: any) => {
    const cleanups = names(keys).map((key) => lookup("effects", key)?.(params())).filter(Boolean)
    return cleanups.length ? () => cleanups.forEach((fn) => fn()) : undefined
  }
  const choose = (transitions: any): any =>
    toArray(transitions).find((t: any) => !t.guard || (isString(t.guard) ? !!guard(t.guard) : t.guard(params())))
  const keep = (path: string, cleanup?: () => void) => {
    if (!cleanup) return
    const existing = effects.get(path)
    effects.set(path, existing ? (callAll(existing, cleanup) as () => void) : cleanup)
  }

  const state = bindable<string>(() => ({
    defaultValue: resolveStateValue(machine, (machine.initialState as any)({ prop })) as string,
    onChange(next, prev) {
      const { exiting, entering } = getExitEnterStates(machine, prev as any, next as any, transition?.reenter) as { exiting: any[]; entering: any[] }
      for (const item of exiting) {
        effects.get(item.path)?.()
        effects.delete(item.path)
      }
      for (const item of exiting) action(item.state?.exit)
      action(transition?.actions)
      for (const item of entering) keep(item.path, run(item.state?.effects))
      if (prev === INIT_STATE) {
        action(machine.entry)
        keep(INIT_STATE, run(machine.effects))
      }
      for (const item of entering) action(item.state?.entry)
    },
  }))

  // Events can come from effects and templates; none of them depends on the machine.
  const send = (event: any): void => untracked(() => {
    if (status !== MachineStatus.Started) {
      if (status === MachineStatus.NotStarted) pending.push(event)
      return
    }
    previousEvent = currentEvent
    currentEvent = event
    const current = state.get()
    const { transitions, source } = findTransition(machine, current as any, event.type)
    const chosen = choose(transitions)
    if (!chosen) return
    transition = chosen
    const target = resolveStateValue(machine, chosen.target ?? current, source) as string
    if (target !== current) state.set(target)
    else if (chosen.reenter) state.invoke(current, current)
    else action(chosen.actions)
    schedule()
  })

  machine.watch?.(params())

  return {
    service: {
      state: getState(), send, context: ctx, prop, refs, computed: derived, event: getEvent(), getStatus: () => status,
      get scope() { return scope() },
    } as unknown as Service<T>,
    start: () => untracked(() => {
      status = MachineStatus.Started
      state.invoke(state.initial!, INIT_STATE)
      for (const event of pending.splice(0)) send(event)
    }),
    stop: () => untracked(() => {
      if (status !== MachineStatus.Started) return
      status = MachineStatus.Stopped
      for (const cleanup of effects.values()) cleanup()
      effects = new Map()
      action(machine.exit)
    }),
  }
}

interface BindableParams<V> {
  defaultValue?: V
  value?: V
  hash?: (value: V) => string
  isEqual?: (a: V, b: V | undefined) => boolean
  onChange?: (value: V, previous: V | undefined) => void
}

/** A value the machine owns, unless `value` is given: then its owner decides. */
function bindable<V>(props: () => BindableParams<V>) {
  const first = untracked(props)
  const initial = first.defaultValue ?? first.value
  const own = signal(initial)
  const get = () => {
    const { value } = props()
    return value !== undefined ? value : own()
  }
  return {
    initial, get,
    set(value: V | ((previous: V) => V)) {
      untracked(() => {
        const params = props()
        const previous = get() as V
        const next = isFunction(value) ? (value as (previous: V) => V)(previous) : value
        if (params.value === undefined) own.set(next)
        if (!(params.isEqual ?? Object.is)(next, previous)) params.onChange?.(next, previous)
      })
    },
    invoke: (next: V, previous: V | string) => untracked(() => props().onChange?.(next, previous as V)),
    hash: (value: V) => props().hash?.(value) ?? String(value),
  }
}
bindable.cleanup = (fn: () => void) => inject(DestroyRef).onDestroy(fn)
bindable.ref = <V>(value: V) => ({ get: () => value, set: (next: V) => { value = next } })
