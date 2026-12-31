import { C as s, a as u, b as r, c as l, d, e as m } from "./menu-BrT50L0y.js";
import { d as f, c as p, w as a, u as t, o as x, a as n, b as o } from "./mount-C9wA9Bgj.js";
const _ = /* @__PURE__ */ f({
  __name: "basic",
  setup(C) {
    return (i, e) => (x(), p(t(m), null, {
      default: a(() => [
        n(t(s), { class: "grid h-32 max-w-sm place-items-center rounded-md border border-dashed text-sm" }, {
          default: a(() => [...e[0] || (e[0] = [
            o(" Right-click here ", -1)
          ])]),
          _: 1
        }),
        n(t(u), null, {
          default: a(() => [
            n(t(r), { value: "copy" }, {
              default: a(() => [
                e[2] || (e[2] = o("Copy ", -1)),
                n(t(l), null, {
                  default: a(() => [...e[1] || (e[1] = [
                    o("⌘C", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            n(t(r), { value: "paste" }, {
              default: a(() => [...e[3] || (e[3] = [
                o("Paste", -1)
              ])]),
              _: 1
            }),
            n(t(d)),
            n(t(r), { value: "rename" }, {
              default: a(() => [...e[4] || (e[4] = [
                o("Rename", -1)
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
