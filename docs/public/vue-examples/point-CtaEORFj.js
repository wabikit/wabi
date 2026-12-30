import { ao as r } from "./zag-BR2RhAVd.js";
function d(o, i) {
  const { left: c, top: a, width: f, height: l } = i.getBoundingClientRect(), n = { x: o.x - c, y: o.y - a }, e = { x: r(n.x / f), y: r(n.y / l) };
  function s(y = {}) {
    const { dir: x = "ltr", orientation: u = "horizontal", inverted: t } = y, g = typeof t == "object" ? t.x : t, p = typeof t == "object" ? t.y : t;
    return u === "horizontal" ? x === "rtl" || g ? 1 - e.x : e.x : p ? 1 - e.y : e.y;
  }
  return { offset: n, percent: e, getPercentValue: s };
}
export {
  d as g
};
