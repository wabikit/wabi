import { C as i, a as d, b, c as C, d as f, e as p } from "./combobox-CcxxzkCq.js";
import { d as x, c as _, w as l, u as a, r as u, o as v, a as t, b as w } from "./mount-DdHNcGDJ.js";
const B = /* @__PURE__ */ x({
  __name: "remote",
  setup(y) {
    const m = ["Bogotá", "Cali", "Cartagena", "Medellín", "Pereira"], s = u([]), r = u("");
    async function c(n) {
      const e = m.filter((o) => o.toLowerCase().includes(n.toLowerCase()));
      s.value = e.map((o) => ({ value: o, label: o }));
    }
    return (n, e) => (v(), _(a(p), {
      modelValue: r.value,
      "onUpdate:modelValue": e[0] || (e[0] = (o) => r.value = o),
      items: s.value,
      filter: !1,
      placeholder: "Type a city",
      class: "w-72",
      onSearch: c
    }, {
      default: l(() => [
        t(a(i), null, {
          default: l(() => [...e[1] || (e[1] = [
            w("City", -1)
          ])]),
          _: 1
        }),
        t(a(d), null, {
          default: l(() => [
            t(a(b)),
            t(a(C))
          ]),
          _: 1
        }),
        t(a(f))
      ]),
      _: 1
    }, 8, ["modelValue", "items"]));
  }
});
export {
  B as default
};
