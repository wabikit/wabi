import { S as t, a as u, b as d, c as m, d as n, e as i } from "./slider-BBwasaJ0.js";
import { d as c, c as f, w as l, u as e, r as p, o as _, a, b as S, t as b } from "./mount-DuN3lKsc.js";
const w = /* @__PURE__ */ c({
  __name: "basic",
  setup(v) {
    const s = p(40);
    return (V, o) => (_(), f(e(i), {
      modelValue: s.value,
      "onUpdate:modelValue": o[0] || (o[0] = (r) => s.value = r),
      name: "volume",
      class: "max-w-sm"
    }, {
      default: l(() => [
        a(e(t), null, {
          default: l(() => [
            S("Volume: " + b(s.value), 1)
          ]),
          _: 1
        }),
        a(e(u), { marks: [0, { value: 50, label: "Half" }, 100] }, {
          default: l(() => [
            a(e(d), null, {
              default: l(() => [
                a(e(m))
              ]),
              _: 1
            }),
            a(e(n))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  w as default
};
