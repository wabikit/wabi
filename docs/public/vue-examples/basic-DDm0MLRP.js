import { p as o, r as p } from "./part-cHHYRMjU.js";
import { d as u, e as f, a as t, w as r, u as a, o as c, b as l } from "./mount-DUhP2Rd4.js";
const s = p.alert, i = o("Alert", "div", { recipe: s.root, defaults: { role: "alert", "aria-atomic": "true" } }), n = o("AlertTitle", "h5", { recipe: s.title }), d = o("AlertDescription", "div", { recipe: s.description }), m = { class: "grid max-w-lg gap-4" }, x = /* @__PURE__ */ u({
  __name: "basic",
  setup(_) {
    return (v, e) => (c(), f("div", m, [
      t(a(i), null, {
        default: r(() => [
          t(a(n), null, {
            default: r(() => [...e[0] || (e[0] = [
              l("Update available", -1)
            ])]),
            _: 1
          }),
          t(a(d), null, {
            default: r(() => [...e[1] || (e[1] = [
              l("Restart the app to use the new version.", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }),
      t(a(i), { appearance: "destructive" }, {
        default: r(() => [
          t(a(n), null, {
            default: r(() => [...e[2] || (e[2] = [
              l("Payment failed", -1)
            ])]),
            _: 1
          }),
          t(a(d), null, {
            default: r(() => [...e[3] || (e[3] = [
              l("Your card was declined. Try another one.", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })
    ]));
  }
});
export {
  x as default
};
