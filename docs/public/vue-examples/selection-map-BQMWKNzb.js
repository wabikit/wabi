import { _ as n } from "./chunk-QZ7TP4HQ-CMUpXQxB.js";
import { R as S, l as p, $ as g } from "./zag-DHpu21T6.js";
var d = {
  itemToValue(h) {
    return typeof h == "string" ? h : p(h) && g(h, "value") ? h.value : "";
  },
  itemToString(h) {
    return typeof h == "string" ? h : p(h) && g(h, "label") ? h.label : d.itemToValue(h);
  },
  isItemDisabled(h) {
    return p(h) && g(h, "disabled") ? !!h.disabled : !1;
  }
}, T = class x {
  constructor(l) {
    n(this, "options", l), n(this, "items"), n(this, "indexMap", null), n(this, "copy", (t) => new x({ ...this.options, items: t ?? [...this.items] })), n(this, "isEqual", (t) => S(this.items, t.items)), n(this, "setItems", (t) => this.copy(t)), n(this, "getValues", (t = this.items) => {
      const i = [];
      for (const e of t) {
        const s = this.getItemValue(e);
        s != null && i.push(s);
      }
      return i;
    }), n(this, "find", (t) => {
      if (t == null) return null;
      const i = this.indexOf(t);
      return i !== -1 ? this.at(i) : null;
    }), n(this, "findMany", (t) => {
      const i = [];
      for (const e of t) {
        const s = this.find(e);
        s != null && i.push(s);
      }
      return i;
    }), n(this, "at", (t) => {
      if (!this.options.groupBy && !this.options.groupSort)
        return this.items[t] ?? null;
      let i = 0;
      const e = this.group();
      for (const [, s] of e)
        for (const r of s) {
          if (i === t) return r;
          i++;
        }
      return null;
    }), n(this, "sortFn", (t, i) => {
      const e = this.indexOf(t), s = this.indexOf(i);
      return (e ?? 0) - (s ?? 0);
    }), n(this, "sort", (t) => [...t].sort(this.sortFn.bind(this))), n(this, "getItemValue", (t) => t == null ? null : this.options.itemToValue?.(t) ?? d.itemToValue(t)), n(this, "getItemDisabled", (t) => t == null ? !1 : this.options.isItemDisabled?.(t) ?? d.isItemDisabled(t)), n(this, "stringifyItem", (t) => t == null ? null : this.options.itemToString?.(t) ?? d.itemToString(t)), n(this, "stringify", (t) => t == null ? null : this.stringifyItem(this.find(t))), n(this, "stringifyItems", (t, i = ", ") => {
      const e = [];
      for (const s of t) {
        const r = this.stringifyItem(s);
        r != null && e.push(r);
      }
      return e.join(i);
    }), n(this, "stringifyMany", (t, i) => this.stringifyItems(this.findMany(t), i)), n(this, "has", (t) => this.indexOf(t) !== -1), n(this, "hasItem", (t) => t == null ? !1 : this.has(this.getItemValue(t))), n(this, "group", () => {
      const { groupBy: t, groupSort: i } = this.options;
      if (!t) return [["", [...this.items]]];
      const e = /* @__PURE__ */ new Map();
      this.items.forEach((r, u) => {
        const o = t(r, u);
        e.has(o) || e.set(o, []), e.get(o).push(r);
      });
      let s = Array.from(e.entries());
      return i && s.sort(([r], [u]) => {
        if (typeof i == "function") return i(r, u);
        if (Array.isArray(i)) {
          const o = i.indexOf(r), f = i.indexOf(u);
          return o === -1 ? 1 : f === -1 ? -1 : o - f;
        }
        return i === "asc" ? r.localeCompare(u) : i === "desc" ? u.localeCompare(r) : 0;
      }), s;
    }), n(this, "getNextValue", (t, i = 1, e = !1) => {
      let s = this.indexOf(t);
      if (s === -1) return null;
      for (s = e ? Math.min(s + i, this.size - 1) : s + i; s <= this.size && this.getItemDisabled(this.at(s)); ) s++;
      return this.getItemValue(this.at(s));
    }), n(this, "getPreviousValue", (t, i = 1, e = !1) => {
      let s = this.indexOf(t);
      if (s === -1) return null;
      for (s = e ? Math.max(s - i, 0) : s - i; s >= 0 && this.getItemDisabled(this.at(s)); ) s--;
      return this.getItemValue(this.at(s));
    }), n(this, "indexOf", (t) => {
      if (t == null) return -1;
      if (!this.options.groupBy && !this.options.groupSort)
        return this.items.findIndex((i) => this.getItemValue(i) === t);
      if (!this.indexMap) {
        this.indexMap = /* @__PURE__ */ new Map();
        let i = 0;
        const e = this.group();
        for (const [, s] of e)
          for (const r of s) {
            const u = this.getItemValue(r);
            u != null && this.indexMap.set(u, i), i++;
          }
      }
      return this.indexMap.get(t) ?? -1;
    }), n(this, "getByText", (t, i) => {
      const e = i != null ? this.indexOf(i) : -1, s = t.length === 1;
      for (let r = 0; r < this.items.length; r++) {
        const u = this.items[(e + r + 1) % this.items.length];
        if (!(s && this.getItemValue(u) === i) && !this.getItemDisabled(u) && b(this.stringifyItem(u), t))
          return u;
      }
    }), n(this, "search", (t, i) => {
      const { state: e, currentValue: s, timeout: r = 350 } = i, u = e.keysSoFar + t, f = u.length > 1 && Array.from(u).every((c) => c === u[0]) ? u[0] : u, v = this.getByText(f, s), M = this.getItemValue(v);
      function y() {
        clearTimeout(e.timer), e.timer = -1;
      }
      function I(c) {
        e.keysSoFar = c, y(), c !== "" && (e.timer = +setTimeout(() => {
          I(""), y();
        }, r));
      }
      return I(u), M;
    }), n(this, "update", (t, i) => {
      let e = this.indexOf(t);
      return e === -1 ? this : this.copy([...this.items.slice(0, e), i, ...this.items.slice(e + 1)]);
    }), n(this, "upsert", (t, i, e = "append") => {
      let s = this.indexOf(t);
      return s === -1 ? (e === "append" ? this.append : this.prepend)(i) : this.copy([...this.items.slice(0, s), i, ...this.items.slice(s + 1)]);
    }), n(this, "insert", (t, ...i) => this.copy(a(this.items, t, ...i))), n(this, "insertBefore", (t, ...i) => {
      let e = this.indexOf(t);
      if (e === -1)
        if (this.items.length === 0) e = 0;
        else return this;
      return this.copy(a(this.items, e, ...i));
    }), n(this, "insertAfter", (t, ...i) => {
      let e = this.indexOf(t);
      if (e === -1)
        if (this.items.length === 0) e = 0;
        else return this;
      return this.copy(a(this.items, e + 1, ...i));
    }), n(this, "prepend", (...t) => this.copy(a(this.items, 0, ...t))), n(this, "append", (...t) => this.copy(a(this.items, this.items.length, ...t))), n(this, "filter", (t) => {
      const i = this.items.filter((e, s) => t(this.stringifyItem(e), s, e));
      return this.copy(i);
    }), n(this, "remove", (...t) => {
      const i = t.map(
        (e) => typeof e == "string" ? e : this.getItemValue(e)
      );
      return this.copy(
        this.items.filter((e) => {
          const s = this.getItemValue(e);
          return s == null ? !1 : !i.includes(s);
        })
      );
    }), n(this, "move", (t, i) => {
      const e = this.indexOf(t);
      return e === -1 ? this : this.copy(m(this.items, [e], i));
    }), n(this, "moveBefore", (t, ...i) => {
      let e = this.items.findIndex((r) => this.getItemValue(r) === t);
      if (e === -1) return this;
      let s = i.map((r) => this.items.findIndex((u) => this.getItemValue(u) === r)).sort((r, u) => r - u);
      return this.copy(m(this.items, s, e));
    }), n(this, "moveAfter", (t, ...i) => {
      let e = this.items.findIndex((r) => this.getItemValue(r) === t);
      if (e === -1) return this;
      let s = i.map((r) => this.items.findIndex((u) => this.getItemValue(u) === r)).sort((r, u) => r - u);
      return this.copy(m(this.items, s, e + 1));
    }), n(this, "reorder", (t, i) => this.copy(m(this.items, [t], i))), n(this, "compareValue", (t, i) => {
      const e = this.indexOf(t), s = this.indexOf(i);
      return e < s ? -1 : e > s ? 1 : 0;
    }), n(this, "range", (t, i) => {
      let e = [], s = t;
      for (; s != null; ) {
        if (this.find(s) && e.push(s), s === i) return e;
        s = this.getNextValue(s);
      }
      return [];
    }), n(this, "getValueRange", (t, i) => t && i ? this.compareValue(t, i) <= 0 ? this.range(t, i) : this.range(i, t) : []), n(this, "toString", () => {
      let t = "";
      for (const i of this.items) {
        const e = this.getItemValue(i), s = this.stringifyItem(i), r = this.getItemDisabled(i), u = [e, s, r].filter(Boolean).join(":");
        t += u + ",";
      }
      return t;
    }), n(this, "toJSON", () => ({
      size: this.size,
      first: this.firstValue,
      last: this.lastValue
    })), this.items = [...l.items];
  }
  /**
   * Returns the number of items in the collection
   */
  get size() {
    return this.items.length;
  }
  /**
   * Returns the first value in the collection
   */
  get firstValue() {
    let l = 0;
    for (; this.getItemDisabled(this.at(l)); ) l++;
    return this.getItemValue(this.at(l));
  }
  /**
   * Returns the last value in the collection
   */
  get lastValue() {
    let l = this.size - 1;
    for (; this.getItemDisabled(this.at(l)); ) l--;
    return this.getItemValue(this.at(l));
  }
  *[Symbol.iterator]() {
    yield* this.items;
  }
}, b = (h, l) => !!h?.toLowerCase().startsWith(l.toLowerCase());
function a(h, l, ...t) {
  return [...h.slice(0, l), ...t, ...h.slice(l)];
}
function m(h, l, t) {
  l = [...l].sort((e, s) => e - s);
  const i = l.map((e) => h[e]);
  for (let e = l.length - 1; e >= 0; e--)
    h = [...h.slice(0, l[e]), ...h.slice(l[e] + 1)];
  return t = Math.max(0, t - l.filter((e) => e < t).length), [...h.slice(0, t), ...i, ...h.slice(t)];
}
function O({
  values: h,
  collection: l,
  selectedItemMap: t
}) {
  const i = [];
  for (const e of h) {
    const s = l.find(e) ?? t.get(e);
    s != null && i.push(s);
  }
  return i;
}
function V({
  selectedItemMap: h,
  values: l,
  selectedItems: t,
  collection: i
}) {
  const e = new Map(h);
  for (const r of t) {
    const u = i.getItemValue(r);
    u != null && e.set(u, r);
  }
  const s = new Set(l);
  for (const r of e.keys())
    s.has(r) || e.delete(r);
  return e;
}
function D({
  values: h,
  collection: l,
  selectedItemMap: t
}) {
  const i = O({ values: h, collection: l, selectedItemMap: t }), e = V({
    selectedItemMap: t,
    values: h,
    selectedItems: i,
    collection: l
  });
  return { selectedItems: i, nextSelectedItemMap: e };
}
function A({
  selectedItems: h,
  collection: l
}) {
  return V({
    selectedItemMap: /* @__PURE__ */ new Map(),
    values: h.map((t) => l.getItemValue(t)).filter(Boolean),
    selectedItems: h,
    collection: l
  });
}
export {
  T as L,
  A as c,
  D as d,
  O as r
};
