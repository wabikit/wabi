import { ap as h, X as s } from "./zag-BR2RhAVd.js";
import { q as g } from "./raf-BdJpLtVt.js";
function p(n, o, e = {}) {
  if (!o) return null;
  const { orientation: l = "both", loop: f = !0, dir: a = "ltr", key: r } = e;
  if (!n.length || !r) return null;
  const i = r === "ArrowUp" || r === "ArrowDown", c = r === "ArrowLeft" || r === "ArrowRight";
  if (!i && !c && r !== "Home" && r !== "End" || l === "vertical" && c || l === "horizontal" && i) return null;
  if (r === "Home") return n[0] || null;
  if (r === "End") return n[n.length - 1] || null;
  const t = n.indexOf(o);
  if (t === -1) return null;
  let u;
  l === "both" ? u = r === "ArrowDown" || (a === "ltr" ? r === "ArrowRight" : r === "ArrowLeft") : u = i ? r === "ArrowDown" : a === "ltr" ? r === "ArrowRight" : r === "ArrowLeft";
  const w = u ? f ? (t + 1) % n.length : Math.min(t + 1, n.length - 1) : f ? (t - 1 + n.length) % n.length : Math.max(0, t - 1);
  return n[w] || null;
}
function k(n) {
  const o = () => {
    const e = s(n);
    n.dispatchEvent(new e.MouseEvent("click"));
  };
  h() ? g(n, "keyup", o) : queueMicrotask(o);
}
export {
  k as c,
  p as n
};
