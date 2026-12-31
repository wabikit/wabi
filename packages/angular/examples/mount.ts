/**
 * Runs examples/<id>.ts, e.g. "dialog/basic", inside `el`. Used by the docs site.
 * It imports the rest on demand: loading this file again must not load Angular twice.
 */
export async function mount(el: HTMLElement, id: string) {
  const { run } = await import("./run")
  return run(el, id)
}
