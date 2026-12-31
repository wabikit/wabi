import { A as n, a as o, b as i, c as u } from "./accordion-dxgsjX8f.js";
import { d, c as l, w as a, u as t, o as p, a as r, b as s } from "./mount-glLbWEOJ.js";
const _ = /* @__PURE__ */ d({
  __name: "basic",
  setup(f) {
    return (m, e) => (p(), l(t(u), {
      "default-value": ["shipping"],
      class: "max-w-md"
    }, {
      default: a(() => [
        r(t(n), { value: "shipping" }, {
          default: a(() => [
            r(t(o), { value: "shipping" }, {
              default: a(() => [...e[0] || (e[0] = [
                s("How long does shipping take?", -1)
              ])]),
              _: 1
            }),
            r(t(i), { value: "shipping" }, {
              default: a(() => [...e[1] || (e[1] = [
                s("Three to five working days.", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        }),
        r(t(n), { value: "returns" }, {
          default: a(() => [
            r(t(o), { value: "returns" }, {
              default: a(() => [...e[2] || (e[2] = [
                s("Can I return an order?", -1)
              ])]),
              _: 1
            }),
            r(t(i), { value: "returns" }, {
              default: a(() => [...e[3] || (e[3] = [
                s("Yes, within 30 days.", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }));
  }
});
export {
  _ as default
};
