import { p as g, r as N } from "./part-cHHYRMjU.js";
import { c as p } from "./context-Dl3U5bEZ.js";
import { b as H, f as $, s as E } from "./icons-UwCTIi5e.js";
import { r as f, h as S, k as T, g as L, f as R, l as C, m as U, d as V, e as A, a as o, w as n, u as a, j as F, t as v, F as x, o as b, b as m, i as I, c as j } from "./mount-DUhP2Rd4.js";
import { T as z, a as G, b as k, c as h, d as M, e as w } from "./table-DmxTpkfw.js";
const D = N.data_table, B = p("DataTable"), q = g("DataTable", "div", {
  props: { selected: Array, defaultSelected: { type: Array, default: () => [] } },
  emits: { "update:selected": (e) => !0 },
  setup(e, { emit: l }) {
    const u = U(/* @__PURE__ */ new Set()), c = f(e.defaultSelected), i = f("");
    return B.provide({
      rows: u,
      selected: C(() => new Set(e.selected ?? c.value)),
      select(r) {
        c.value = r;
        const s = r.length;
        i.value = s === 0 ? "No rows selected" : `${s} row${s === 1 ? "" : "s"} selected`, l("update:selected", r);
      }
    }), (r) => ({ children: [r(), S("span", { role: "status", class: "sr-only" }, i.value)] });
  }
}), y = g("DataTableCheckbox", "input", {
  recipe: D.checkbox,
  props: { value: String, selectAll: Boolean, rowLabel: String },
  setup(e) {
    const { rows: l, selected: u, select: c } = B.use(), i = f(), r = C(
      () => e.selectAll ? l.size > 0 && [...l].every((t) => u.value.has(t)) : u.value.has(e.value)
    );
    e.selectAll || (T(() => e.value, (t, d) => {
      d && l.delete(d), l.add(t);
    }, { immediate: !0 }), L(() => l.delete(e.value)), R(
      () => T(r, (t) => {
        const d = i.value?.closest("tr");
        d?.toggleAttribute("data-state", t), t && d?.setAttribute("data-state", "selected"), t ? d?.setAttribute("aria-selected", "true") : d?.removeAttribute("aria-selected");
      }, { immediate: !0, flush: "post" })
    ));
    const s = (t) => {
      const d = new Set(u.value);
      for (const _ of e.selectAll ? l : [e.value]) t ? d.add(_) : d.delete(_);
      c([...d]);
    };
    return () => ({
      attrs: {
        ref: i,
        type: "checkbox",
        value: e.value,
        checked: r.value,
        indeterminate: e.selectAll && !r.value && [...l].some((t) => u.value.has(t)),
        "aria-label": e.selectAll ? "Select all rows" : `Select row ${e.rowLabel ?? e.value}`,
        onChange: (t) => s(t.target.checked)
      }
    });
  }
}), J = { asc: $, desc: H }, K = { asc: ", sorted ascending", desc: ", sorted descending" }, O = g("DataTableColumnHeader", "a", {
  recipe: D.column_header,
  props: { href: String, sorted: String },
  setup: (e) => (l) => ({
    tag: e.href === void 0 ? "button" : "a",
    attrs: e.href === void 0 ? { type: "button" } : { href: e.href },
    children: [
      l(),
      e.sorted ? J[e.sorted]("h-3.5 w-3.5") : E("h-3.5 w-3.5 opacity-50"),
      e.sorted && S("span", { class: "sr-only" }, K[e.sorted])
    ]
  })
}), P = { class: "mt-4 text-sm text-muted-foreground" }, ee = /* @__PURE__ */ V({
  __name: "basic",
  setup(e) {
    const l = f([
      { id: "1", name: "Ada", role: "Admin" },
      { id: "2", name: "Grace", role: "Editor" },
      { id: "3", name: "Alan", role: "Editor" }
    ]), u = f([]), c = f();
    function i() {
      c.value = c.value === "asc" ? "desc" : "asc";
      const r = c.value === "asc" ? 1 : -1;
      l.value.sort((s, t) => r * s.name.localeCompare(t.name));
    }
    return (r, s) => (b(), A(x, null, [
      o(a(q), {
        selected: u.value,
        "onUpdate:selected": s[0] || (s[0] = (t) => u.value = t)
      }, {
        default: n(() => [
          o(a(z), null, {
            default: n(() => [
              o(a(G), null, {
                default: n(() => [
                  o(a(k), null, {
                    default: n(() => [
                      o(a(h), { class: "w-10" }, {
                        default: n(() => [
                          o(a(y), { "select-all": "" })
                        ]),
                        _: 1
                      }),
                      o(a(h), {
                        "aria-sort": c.value && `${c.value}ending`
                      }, {
                        default: n(() => [
                          o(a(O), {
                            sorted: c.value,
                            onClick: i
                          }, {
                            default: n(() => [...s[1] || (s[1] = [
                              m("Name", -1)
                            ])]),
                            _: 1
                          }, 8, ["sorted"])
                        ]),
                        _: 1
                      }, 8, ["aria-sort"]),
                      o(a(h), null, {
                        default: n(() => [...s[2] || (s[2] = [
                          m("Role", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              o(a(M), null, {
                default: n(() => [
                  (b(!0), A(x, null, I(l.value, (t) => (b(), j(a(k), {
                    key: t.id
                  }, {
                    default: n(() => [
                      o(a(w), null, {
                        default: n(() => [
                          o(a(y), {
                            value: t.id,
                            "row-label": t.name
                          }, null, 8, ["value", "row-label"])
                        ]),
                        _: 2
                      }, 1024),
                      o(a(w), null, {
                        default: n(() => [
                          m(v(t.name), 1)
                        ]),
                        _: 2
                      }, 1024),
                      o(a(w), null, {
                        default: n(() => [
                          m(v(t.role), 1)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    _: 2
                  }, 1024))), 128))
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["selected"]),
      F("p", P, v(u.value.length) + " selected", 1)
    ], 64));
  }
});
export {
  ee as default
};
