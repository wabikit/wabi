import { B as s } from "./button-BYl0-csZ.js";
import { L as l, I as n } from "./input-C00P1BAm.js";
import { P as p, c as f, d as i, e as m } from "./popover-SOcxozfp.js";
import { d as u, c as d, w as o, u as e, o as _, a as r, b as t } from "./mount-glLbWEOJ.js";
const C = /* @__PURE__ */ u({
  __name: "basic",
  setup(v) {
    return (P, a) => (_(), d(e(m), null, {
      default: o(() => [
        r(e(p), {
          as: e(s),
          appearance: "outline"
        }, {
          default: o(() => [...a[0] || (a[0] = [
            t("Rename", -1)
          ])]),
          _: 1
        }, 8, ["as"]),
        r(e(f), {
          "aria-label": "Rename file",
          class: "grid gap-3"
        }, {
          default: o(() => [
            r(e(l), { for: "file-name" }, {
              default: o(() => [...a[1] || (a[1] = [
                t("File name", -1)
              ])]),
              _: 1
            }),
            r(e(n), {
              id: "file-name",
              "model-value": "report.pdf"
            }),
            r(e(i), null, {
              default: o(() => [...a[2] || (a[2] = [
                t("Save", -1)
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
  C as default
};
