import { L as t, I as r } from "./input-CiCTprbW.js";
import { d as o, e as n, a, w as m, u as s, o as u, b as d } from "./mount-DuN3lKsc.js";
const i = { class: "grid w-full max-w-sm gap-2" }, _ = /* @__PURE__ */ o({
  __name: "basic",
  setup(p) {
    return (c, e) => (u(), n("div", i, [
      a(s(t), { for: "username" }, {
        default: m(() => [...e[0] || (e[0] = [
          d("Username", -1)
        ])]),
        _: 1
      }),
      a(s(r), { id: "username" })
    ]));
  }
});
export {
  _ as default
};
