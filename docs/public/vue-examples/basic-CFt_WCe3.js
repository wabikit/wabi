import { a as o, b as n } from "./toggle-CZDFE5hD.js";
import { d as i, e as m, a as l, w as a, u as t, r as f, o as p, b as u } from "./mount-SnJmq5X-.js";
const g = { class: "flex flex-wrap gap-6" }, T = /* @__PURE__ */ i({
  __name: "basic",
  setup(v) {
    const s = f(["left"]), r = f(["bold"]);
    return (V, e) => (p(), m("div", g, [
      l(t(n), {
        modelValue: s.value,
        "onUpdate:modelValue": e[0] || (e[0] = (d) => s.value = d),
        name: "align",
        "aria-label": "Alignment"
      }, {
        default: a(() => [
          l(t(o), { value: "left" }, {
            default: a(() => [...e[2] || (e[2] = [
              u("Left", -1)
            ])]),
            _: 1
          }),
          l(t(o), { value: "center" }, {
            default: a(() => [...e[3] || (e[3] = [
              u("Center", -1)
            ])]),
            _: 1
          }),
          l(t(o), { value: "right" }, {
            default: a(() => [...e[4] || (e[4] = [
              u("Right", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      l(t(n), {
        modelValue: r.value,
        "onUpdate:modelValue": e[1] || (e[1] = (d) => r.value = d),
        multiple: "",
        "aria-label": "Text style"
      }, {
        default: a(() => [
          l(t(o), { value: "bold" }, {
            default: a(() => [...e[5] || (e[5] = [
              u("Bold", -1)
            ])]),
            _: 1
          }),
          l(t(o), { value: "italic" }, {
            default: a(() => [...e[6] || (e[6] = [
              u("Italic", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]));
  }
});
export {
  T as default
};
