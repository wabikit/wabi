import { C as r, a as n, b, c as m, d as c, e as C } from "./combobox-BRqvGuX-.js";
import { d, c as i, w as l, u as o, r as x, o as p, a as e, b as f } from "./mount-SnJmq5X-.js";
const y = /* @__PURE__ */ d({
  __name: "basic",
  setup(_) {
    const s = [
      { value: "co", label: "Colombia" },
      { value: "cr", label: "Costa Rica" },
      { value: "mx", label: "Mexico" },
      { value: "pe", label: "Peru" }
    ], t = x("");
    return (v, a) => (p(), i(o(C), {
      modelValue: t.value,
      "onUpdate:modelValue": a[0] || (a[0] = (u) => t.value = u),
      items: s,
      name: "country",
      class: "w-72"
    }, {
      default: l(() => [
        e(o(r), null, {
          default: l(() => [...a[1] || (a[1] = [
            f("Country", -1)
          ])]),
          _: 1
        }),
        e(o(n), null, {
          default: l(() => [
            e(o(b)),
            e(o(m))
          ]),
          _: 1
        }),
        e(o(c))
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  y as default
};
