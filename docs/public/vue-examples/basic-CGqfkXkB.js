import { f as m, a as _, b as r, c as n, d as b, e as d, T as p } from "./table-DmxTpkfw.js";
import { d as T, c as x, w as t, u as a, o as f, a as e, b as s, e as g, F as c, i as k, t as o } from "./mount-DUhP2Rd4.js";
const w = /* @__PURE__ */ T({
  __name: "basic",
  setup(B) {
    const i = [
      { id: "INV-001", status: "Paid", amount: "$250.00" },
      { id: "INV-002", status: "Pending", amount: "$150.00" }
    ];
    return (C, l) => (f(), x(a(p), null, {
      default: t(() => [
        e(a(m), null, {
          default: t(() => [...l[0] || (l[0] = [
            s("Recent invoices", -1)
          ])]),
          _: 1
        }),
        e(a(_), null, {
          default: t(() => [
            e(a(r), null, {
              default: t(() => [
                e(a(n), null, {
                  default: t(() => [...l[1] || (l[1] = [
                    s("Invoice", -1)
                  ])]),
                  _: 1
                }),
                e(a(n), null, {
                  default: t(() => [...l[2] || (l[2] = [
                    s("Status", -1)
                  ])]),
                  _: 1
                }),
                e(a(n), { class: "text-right" }, {
                  default: t(() => [...l[3] || (l[3] = [
                    s("Amount", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        e(a(b), null, {
          default: t(() => [
            (f(), g(c, null, k(i, (u) => e(a(r), {
              key: u.id
            }, {
              default: t(() => [
                e(a(d), { class: "font-medium" }, {
                  default: t(() => [
                    s(o(u.id), 1)
                  ]),
                  _: 2
                }, 1024),
                e(a(d), null, {
                  default: t(() => [
                    s(o(u.status), 1)
                  ]),
                  _: 2
                }, 1024),
                e(a(d), { class: "text-right" }, {
                  default: t(() => [
                    s(o(u.amount), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 2
            }, 1024)), 64))
          ]),
          _: 1
        })
      ]),
      _: 1
    }));
  }
});
export {
  w as default
};
