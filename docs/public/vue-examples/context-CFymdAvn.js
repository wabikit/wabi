import { v as t, x as o } from "./mount-C9wA9Bgj.js";
function s(n) {
  const r = Symbol(n);
  return {
    provide: (e) => o(r, e),
    use() {
      const e = t(r, null);
      if (e === null) throw new Error(`[wabi] This component must be used inside <${n}>`);
      return e;
    }
  };
}
export {
  s as c
};
