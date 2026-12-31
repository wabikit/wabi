import { h as c, C as f, d as b, c as F, w as i, n as v, u as r, o as g, a as o, b as n, r as m } from "./mount-SnJmq5X-.js";
import { B as x } from "./button-Bs0hHpvY.js";
import { p as s, r as w } from "./part-Bb0-4wn7.js";
import { I as y } from "./input-CrsmjeO9.js";
const l = w.form, B = s("Form", "form", { recipe: l.root }), C = s("FormField", "div", { recipe: l.field }), V = s("FormLabel", "label", { recipe: l.label }), _ = s("FormDescription", "p", { recipe: l.description }), M = s("FormMessage", "p", {
  recipe: l.message,
  props: { text: String },
  defaults: { role: "alert" },
  setup: (u) => (a) => {
    const t = u.text || a();
    return t ? { children: t } : { wrap: () => c(f) };
  }
}), S = /* @__PURE__ */ b({
  __name: "basic",
  setup(u) {
    const a = m(""), t = m("");
    function p() {
      t.value = a.value.includes("@") ? "" : "Write an email address with an @.";
    }
    return (k, e) => (g(), F(r(B), {
      class: "max-w-sm",
      novalidate: "",
      onSubmit: v(p, ["prevent"])
    }, {
      default: i(() => [
        o(r(C), null, {
          default: i(() => [
            o(r(V), { for: "signup-email" }, {
              default: i(() => [...e[1] || (e[1] = [
                n("Email", -1)
              ])]),
              _: 1
            }),
            o(r(y), {
              id: "signup-email",
              modelValue: a.value,
              "onUpdate:modelValue": e[0] || (e[0] = (d) => a.value = d),
              name: "email",
              type: "email",
              invalid: !!t.value,
              "aria-describedby": "signup-help signup-error"
            }, null, 8, ["modelValue", "invalid"]),
            o(r(_), { id: "signup-help" }, {
              default: i(() => [...e[2] || (e[2] = [
                n("We only write about your account.", -1)
              ])]),
              _: 1
            }),
            o(r(M), {
              id: "signup-error",
              text: t.value
            }, null, 8, ["text"])
          ]),
          _: 1
        }),
        o(r(x), { type: "submit" }, {
          default: i(() => [...e[3] || (e[3] = [
            n("Create account", -1)
          ])]),
          _: 1
        })
      ]),
      _: 1
    }));
  }
});
export {
  S as default
};
