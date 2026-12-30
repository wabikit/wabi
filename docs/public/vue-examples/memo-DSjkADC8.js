import { R as p } from "./zag-BZ5afQ41.js";
function h(o, r, u) {
  let t = [], n;
  return (s) => {
    const e = o(s);
    return (e.length !== t.length || e.some((l, m) => !p(t[m], l))) && (t = e, n = r(e, s)), n;
  };
}
export {
  h as m
};
