import { B as i } from "./button-wMv2W_xj.js";
import { C as m, a as s, b as f, c as p, d as C, e as v } from "./card-CTyM8ELK.js";
import { C as V } from "./checkbox-BPmNib1e.js";
import { L as b, I as x } from "./input-CiCTprbW.js";
import { d as k, c as B, w as l, u as a, o as g, a as t, b as o, r as n } from "./mount-DuN3lKsc.js";
const N = /* @__PURE__ */ k({
  __name: "invite",
  setup(y) {
    const r = n(""), u = n(!0);
    return (I, e) => (g(), B(a(v), null, {
      default: l(() => [
        t(a(m), null, {
          default: l(() => [
            t(a(s), { level: 2 }, {
              default: l(() => [...e[2] || (e[2] = [
                o("Invite a teammate", -1)
              ])]),
              _: 1
            }),
            t(a(f), null, {
              default: l(() => [...e[3] || (e[3] = [
                o("They get a link by email.", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        }),
        t(a(p), { class: "grid gap-3" }, {
          default: l(() => [
            t(a(b), { for: "email" }, {
              default: l(() => [...e[4] || (e[4] = [
                o("Email", -1)
              ])]),
              _: 1
            }),
            t(a(x), {
              id: "email",
              modelValue: r.value,
              "onUpdate:modelValue": e[0] || (e[0] = (d) => r.value = d),
              type: "email"
            }, null, 8, ["modelValue"]),
            t(a(V), {
              modelValue: u.value,
              "onUpdate:modelValue": e[1] || (e[1] = (d) => u.value = d),
              name: "edit"
            }, {
              default: l(() => [...e[5] || (e[5] = [
                o("Can edit", -1)
              ])]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        t(a(C), null, {
          default: l(() => [
            t(a(i), null, {
              default: l(() => [...e[6] || (e[6] = [
                o("Send invite", -1)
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
  N as default
};
