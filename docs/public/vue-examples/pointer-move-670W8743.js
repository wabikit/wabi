import { h as r, C as s } from "./zag-BZ5afQ41.js";
import { d as m } from "./text-selection-rkk18mC1.js";
function M(t, i) {
  const { onPointerMove: a, onPointerUp: p } = i, c = (o) => {
    const n = s(o), u = Math.sqrt(n.x ** 2 + n.y ** 2), l = o.pointerType === "touch" ? 10 : 5;
    if (!(u < l)) {
      if (o.pointerType === "mouse" && o.buttons === 0) {
        e(o);
        return;
      }
      a({ point: n, event: o });
    }
  }, e = (o) => {
    const n = s(o);
    p({ point: n, event: o });
  }, f = [
    r(t, "pointermove", c, !1),
    r(t, "pointerup", e, !1),
    r(t, "pointercancel", e, !1),
    r(t, "contextmenu", e, !1),
    m({ doc: t })
  ];
  return () => {
    f.forEach((o) => o());
  };
}
export {
  M as t
};
