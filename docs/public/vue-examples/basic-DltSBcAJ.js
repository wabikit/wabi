import { p as s, r as p } from "./part-DqKFxthf.js";
import { d as u, e as i, a, w as r, u as e, o as d, b as o } from "./mount-DuN3lKsc.js";
const l = p.avatar, n = s("Avatar", "span", { recipe: l.root }), f = s("AvatarImage", "img", { recipe: l.image, defaults: { alt: "" } }), c = s("AvatarFallback", "span", { recipe: l.fallback }), m = { class: "flex gap-3" }, b = /* @__PURE__ */ u({
  __name: "basic",
  setup(v) {
    return (_, t) => (d(), i("div", m, [
      a(e(n), null, {
        default: r(() => [
          a(e(f), {
            src: "/avatar-sample.svg",
            alt: "Ada Lovelace"
          }),
          a(e(c), null, {
            default: r(() => [...t[0] || (t[0] = [
              o("AL", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }),
      a(e(n), null, {
        default: r(() => [
          a(e(c), null, {
            default: r(() => [...t[1] || (t[1] = [
              o("GH", -1)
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
  b as default
};
