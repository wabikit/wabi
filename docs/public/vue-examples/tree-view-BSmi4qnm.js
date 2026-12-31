import { p as De, r as Ie, m as P } from "./part-D7YzpDsu.js";
import { e as he, c as Ae, i as Be, j as Le, k as we } from "./icons-2Ay1xrJO.js";
import { R as J, l as $, $ as X, c as Oe, u as O, r as Z, j as F, J as ge, i as ee, d as N, L as G, B as w, a as U, b as _e, a1 as Ke, g as Me, ay as fe, K as Fe, f as He, P as pe, s as te, az as ne, ax as q, aA as se, q as je, x as Ge, o as We } from "./zag-DHpu21T6.js";
import { _ as h } from "./chunk-QZ7TP4HQ-CMUpXQxB.js";
import { s as $e } from "./form-DS1Z4vXs.js";
import { g as re } from "./typeahead-BzJrLLrh.js";
import { r as K } from "./raf-BdJpLtVt.js";
import { h as x, l as Xe } from "./mount-DdHNcGDJ.js";
function ve(t, s, e) {
  for (let n = 0; n < s.length; n++) t = e.getChildren(t, s.slice(n + 1))[s[n]];
  return t;
}
function Ue(t) {
  const s = qe(t), e = [], n = /* @__PURE__ */ new Set();
  for (const o of s) {
    const r = o.join();
    n.has(r) || (n.add(r), e.push(o));
  }
  return e;
}
function xe(t, s) {
  for (let e = 0; e < Math.min(t.length, s.length); e++) {
    if (t[e] < s[e]) return -1;
    if (t[e] > s[e]) return 1;
  }
  return t.length - s.length;
}
function qe(t) {
  return t.sort(xe);
}
function Ye(t, s) {
  let e;
  return k(t, {
    ...s,
    onEnter: (n, o) => {
      if (s.predicate(n, o))
        return e = n, "stop";
    }
  }), e;
}
function Je(t, s) {
  const e = [];
  return k(t, {
    onEnter: (n, o) => {
      s.predicate(n, o) && e.push(n);
    },
    getChildren: s.getChildren
  }), e;
}
function Ne(t, s) {
  let e;
  return k(t, {
    onEnter: (n, o) => {
      if (s.predicate(n, o))
        return e = [...o], "stop";
    },
    getChildren: s.getChildren
  }), e;
}
function Ze(t, s) {
  let e = s.initialResult;
  return k(t, {
    ...s,
    onEnter: (n, o) => {
      e = s.nextResult(e, n, o);
    }
  }), e;
}
function Qe(t, s) {
  return Ze(t, {
    ...s,
    initialResult: [],
    nextResult: (e, n, o) => (e.push(...s.transform(n, o)), e)
  });
}
function ze(t, s) {
  const { predicate: e, create: n, getChildren: o } = s, r = (a, i) => {
    const c = o(a, i), g = [];
    c.forEach((y, A) => {
      const m = [...i, A], S = r(y, m);
      S && g.push(S);
    });
    const C = i.length === 0, E = e(a, i), b = g.length > 0;
    return C || E || b ? n(a, g, i) : null;
  };
  return r(t, []) || n(t, [], []);
}
function et(t, s) {
  const e = [];
  let n = 0;
  const o = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  return k(t, {
    getChildren: s.getChildren,
    onEnter: (a, i) => {
      o.has(a) || o.set(a, n++);
      const c = s.getChildren(a, i);
      c.forEach((y) => {
        r.has(y) || r.set(y, a), o.has(y) || o.set(y, n++);
      });
      const g = c.length > 0 ? c.map((y) => o.get(y)) : void 0, C = r.get(a), E = C ? o.get(C) : void 0, b = o.get(a);
      e.push({ ...a, _children: g, _parent: E, _index: b });
    }
  }), e;
}
function tt(t, s) {
  return { type: "insert", index: t, nodes: s };
}
function nt(t) {
  return { type: "remove", indexes: t };
}
function ae() {
  return { type: "replace" };
}
function Ve(t) {
  return [t.slice(0, -1), t[t.length - 1]];
}
function be(t, s, e = /* @__PURE__ */ new Map()) {
  const [n, o] = Ve(t);
  for (let a = n.length - 1; a >= 0; a--) {
    const i = n.slice(0, a).join();
    e.get(i)?.type !== "remove" && e.set(i, ae());
  }
  const r = e.get(n.join());
  return r?.type === "remove" ? e.set(n.join(), {
    type: "removeThenInsert",
    removeIndexes: r.indexes,
    insertIndex: o,
    insertNodes: s
  }) : e.set(n.join(), tt(o, s)), e;
}
function ye(t) {
  const s = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const o = n.slice(0, -1).join(), r = e.get(o) ?? [];
    r.push(n[n.length - 1]), e.set(
      o,
      r.sort((a, i) => a - i)
    );
  }
  for (const n of t)
    for (let o = n.length - 2; o >= 0; o--) {
      const r = n.slice(0, o).join();
      s.has(r) || s.set(r, ae());
    }
  for (const [n, o] of e)
    s.set(n, nt(o));
  return s;
}
function st(t, s) {
  const e = /* @__PURE__ */ new Map(), [n, o] = Ve(t);
  for (let r = n.length - 1; r >= 0; r--) {
    const a = n.slice(0, r).join();
    e.set(a, ae());
  }
  return e.set(n.join(), {
    type: "removeThenInsert",
    removeIndexes: [o],
    insertIndex: o,
    insertNodes: [s]
  }), e;
}
function Q(t, s, e) {
  return ot(t, {
    ...e,
    getChildren: (n, o) => {
      const r = o.join();
      switch (s.get(r)?.type) {
        case "replace":
        case "remove":
        case "removeThenInsert":
        case "insert":
          return e.getChildren(n, o);
        default:
          return [];
      }
    },
    transform: (n, o, r) => {
      const a = r.join(), i = s.get(a);
      switch (i?.type) {
        case "remove":
          return e.create(
            n,
            o.filter((C, E) => !i.indexes.includes(E)),
            r
          );
        case "removeThenInsert":
          const c = o.filter((C, E) => !i.removeIndexes.includes(E)), g = i.removeIndexes.reduce(
            (C, E) => E < C ? C - 1 : C,
            i.insertIndex
          );
          return e.create(n, Ce(c, g, 0, ...i.insertNodes), r);
        case "insert":
          return e.create(n, Ce(o, i.index, 0, ...i.nodes), r);
        case "replace":
          return e.create(n, o, r);
        default:
          return n;
      }
    }
  });
}
function Ce(t, s, e, ...n) {
  return [...t.slice(0, s), ...n, ...t.slice(s + e)];
}
function ot(t, s) {
  const e = {};
  return k(t, {
    ...s,
    onLeave: (n, o) => {
      const r = [0, ...o], a = r.join(), i = s.transform(n, e[a] ?? [], o), c = r.slice(0, -1).join(), g = e[c] ?? [];
      g.push(i), e[c] = g;
    }
  }), e[""][0];
}
function rt(t, s) {
  const { nodes: e, at: n } = s;
  if (n.length === 0) throw new Error("Can't insert nodes at the root");
  const o = be(n, e);
  return Q(t, o, s);
}
function at(t, s) {
  if (s.at.length === 0) return s.node;
  const e = st(s.at, s.node);
  return Q(t, e, s);
}
function it(t, s) {
  if (s.indexPaths.length === 0) return t;
  for (const n of s.indexPaths)
    if (n.length === 0) throw new Error("Can't remove the root node");
  const e = ye(s.indexPaths);
  return Q(t, e, s);
}
function dt(t, s) {
  if (s.indexPaths.length === 0) return t;
  for (const r of s.indexPaths)
    if (r.length === 0) throw new Error("Can't move the root node");
  if (s.to.length === 0) throw new Error("Can't move nodes to the root");
  const e = Ue(s.indexPaths), n = e.map((r) => ve(t, r, s)), o = be(s.to, n, ye(e));
  return Q(t, o, s);
}
function k(t, s) {
  const { onEnter: e, onLeave: n, getChildren: o } = s;
  let r = [], a = [{ node: t }];
  const i = s.reuseIndexPath ? () => r : () => r.slice();
  for (; a.length > 0; ) {
    let c = a[a.length - 1];
    if (c.state === void 0) {
      const C = e?.(c.node, i());
      if (C === "stop") return;
      c.state = C === "skip" ? -1 : 0;
    }
    const g = c.children || o(c.node, i());
    if (c.children || (c.children = g), c.state !== -1) {
      if (c.state < g.length) {
        let E = c.state;
        r.push(E), a.push({ node: g[E] }), c.state = E + 1;
        continue;
      }
      if (n?.(c.node, i()) === "stop") return;
    }
    r.pop(), a.pop();
  }
}
var Se = class Te {
  constructor(s) {
    h(this, "options", s), h(this, "rootNode"), h(this, "isEqual", (e) => J(this.rootNode, e.rootNode)), h(this, "getNodeChildren", (e) => this.options.nodeToChildren?.(e) ?? j.nodeToChildren(e) ?? []), h(this, "resolveIndexPath", (e) => typeof e == "string" ? this.getIndexPath(e) : e), h(this, "resolveNode", (e) => {
      const n = this.resolveIndexPath(e);
      return n ? this.at(n) : void 0;
    }), h(this, "getNodeChildrenCount", (e) => this.options.nodeToChildrenCount?.(e) ?? j.nodeToChildrenCount(e)), h(this, "getNodeValue", (e) => this.options.nodeToValue?.(e) ?? j.nodeToValue(e)), h(this, "getNodeDisabled", (e) => this.options.isNodeDisabled?.(e) ?? j.isNodeDisabled(e)), h(this, "stringify", (e) => {
      const n = this.findNode(e);
      return n ? this.stringifyNode(n) : null;
    }), h(this, "stringifyNode", (e) => this.options.nodeToString?.(e) ?? j.nodeToString(e)), h(this, "getFirstNode", (e = this.rootNode, n = {}) => {
      let o;
      return k(e, {
        getChildren: this.getNodeChildren,
        onEnter: (r, a) => {
          if (!this.isSameNode(r, e)) {
            if (n.skip?.({ value: this.getNodeValue(r), node: r, indexPath: a })) return "skip";
            if (!o && a.length > 0 && !this.getNodeDisabled(r))
              return o = r, "stop";
          }
        }
      }), o;
    }), h(this, "getLastNode", (e = this.rootNode, n = {}) => {
      let o;
      return k(e, {
        getChildren: this.getNodeChildren,
        onEnter: (r, a) => {
          if (!this.isSameNode(r, e)) {
            if (n.skip?.({ value: this.getNodeValue(r), node: r, indexPath: a })) return "skip";
            a.length > 0 && !this.getNodeDisabled(r) && (o = r);
          }
        }
      }), o;
    }), h(this, "at", (e) => ve(this.rootNode, e, {
      getChildren: this.getNodeChildren
    })), h(this, "findNode", (e, n = this.rootNode) => Ye(n, {
      getChildren: this.getNodeChildren,
      predicate: (o) => this.getNodeValue(o) === e
    })), h(this, "findNodes", (e, n = this.rootNode) => {
      const o = new Set(e.filter((r) => r != null));
      return Je(n, {
        getChildren: this.getNodeChildren,
        predicate: (r) => o.has(this.getNodeValue(r))
      });
    }), h(this, "sort", (e) => e.reduce((n, o) => {
      const r = this.getIndexPath(o);
      return r && n.push({ value: o, indexPath: r }), n;
    }, []).sort((n, o) => xe(n.indexPath, o.indexPath)).map(({ value: n }) => n)), h(this, "getValue", (e) => {
      const n = this.at(e);
      return n ? this.getNodeValue(n) : void 0;
    }), h(this, "getValuePath", (e) => {
      if (!e) return [];
      const n = [];
      let o = [...e];
      for (; o.length > 0; ) {
        const r = this.at(o);
        r && n.unshift(this.getNodeValue(r)), o.pop();
      }
      return n;
    }), h(this, "getDepth", (e) => Ne(this.rootNode, {
      getChildren: this.getNodeChildren,
      predicate: (o) => this.getNodeValue(o) === e
    })?.length ?? 0), h(this, "isSameNode", (e, n) => this.getNodeValue(e) === this.getNodeValue(n)), h(this, "isRootNode", (e) => this.isSameNode(e, this.rootNode)), h(this, "contains", (e, n) => !e || !n ? !1 : n.slice(0, e.length).every((o, r) => e[r] === n[r])), h(this, "getNextNode", (e, n = {}) => {
      let o = !1, r;
      return k(this.rootNode, {
        getChildren: this.getNodeChildren,
        onEnter: (a, i) => {
          if (this.isRootNode(a)) return;
          const c = this.getNodeValue(a);
          if (n.skip?.({ value: c, node: a, indexPath: i }))
            return c === e && (o = !0), "skip";
          if (o && !this.getNodeDisabled(a))
            return r = a, "stop";
          c === e && (o = !0);
        }
      }), r;
    }), h(this, "getPreviousNode", (e, n = {}) => {
      let o, r = !1;
      return k(this.rootNode, {
        getChildren: this.getNodeChildren,
        onEnter: (a, i) => {
          if (this.isRootNode(a)) return;
          const c = this.getNodeValue(a);
          if (n.skip?.({ value: c, node: a, indexPath: i }))
            return "skip";
          if (c === e)
            return r = !0, "stop";
          this.getNodeDisabled(a) || (o = a);
        }
      }), r ? o : void 0;
    }), h(this, "getParentNodes", (e) => {
      const n = this.resolveIndexPath(e)?.slice();
      if (!n) return [];
      const o = [];
      for (; n.length > 0; ) {
        n.pop();
        const r = this.at(n);
        r && !this.isRootNode(r) && o.unshift(r);
      }
      return o;
    }), h(this, "getDescendantNodes", (e, n) => {
      const o = this.resolveNode(e);
      if (!o) return [];
      const r = [];
      return k(o, {
        getChildren: this.getNodeChildren,
        onEnter: (a, i) => {
          i.length !== 0 && (!n?.withBranch && this.isBranchNode(a) || r.push(a));
        }
      }), r;
    }), h(this, "getDescendantValues", (e, n) => this.getDescendantNodes(e, n).map((r) => this.getNodeValue(r))), h(this, "getParentIndexPath", (e) => e.slice(0, -1)), h(this, "getParentNode", (e) => {
      const n = this.resolveIndexPath(e);
      return n ? this.at(this.getParentIndexPath(n)) : void 0;
    }), h(this, "visit", (e) => {
      const { skip: n, ...o } = e;
      k(this.rootNode, {
        ...o,
        getChildren: this.getNodeChildren,
        onEnter: (r, a) => {
          if (!this.isRootNode(r))
            return n?.({ value: this.getNodeValue(r), node: r, indexPath: a }) ? "skip" : o.onEnter?.(r, a);
        }
      });
    }), h(this, "getPreviousSibling", (e) => {
      const n = this.getParentNode(e);
      if (!n) return;
      const o = this.getNodeChildren(n);
      let r = e[e.length - 1];
      for (; --r >= 0; ) {
        const a = o[r];
        if (!this.getNodeDisabled(a)) return a;
      }
    }), h(this, "getNextSibling", (e) => {
      const n = this.getParentNode(e);
      if (!n) return;
      const o = this.getNodeChildren(n);
      let r = e[e.length - 1];
      for (; ++r < o.length; ) {
        const a = o[r];
        if (!this.getNodeDisabled(a)) return a;
      }
    }), h(this, "getSiblingNodes", (e) => {
      const n = this.getParentNode(e);
      return n ? this.getNodeChildren(n) : [];
    }), h(this, "getValues", (e = this.rootNode) => Qe(e, {
      getChildren: this.getNodeChildren,
      transform: (o) => [this.getNodeValue(o)]
    }).slice(1)), h(this, "isValidDepth", (e, n) => n == null ? !0 : typeof n == "function" ? n(e.length) : e.length === n), h(this, "isBranchNode", (e) => this.getNodeChildren(e).length > 0 || this.getNodeChildrenCount(e) != null), h(this, "getBranchValues", (e = this.rootNode, n = {}) => {
      let o = [];
      return k(e, {
        getChildren: this.getNodeChildren,
        onEnter: (r, a) => {
          if (a.length === 0) return;
          const i = this.getNodeValue(r);
          if (n.skip?.({ value: i, node: r, indexPath: a })) return "skip";
          this.isBranchNode(r) && this.isValidDepth(a, n.depth) && o.push(this.getNodeValue(r));
        }
      }), o;
    }), h(this, "flatten", (e = this.rootNode) => et(e, { getChildren: this.getNodeChildren })), h(this, "_create", (e, n) => this.getNodeChildren(e).length > 0 || n.length > 0 ? { ...e, children: n } : { ...e }), h(this, "_insert", (e, n, o) => this.copy(
      rt(e, { at: n, nodes: o, getChildren: this.getNodeChildren, create: this._create })
    )), h(this, "copy", (e) => new Te({ ...this.options, rootNode: e })), h(this, "_replace", (e, n, o) => this.copy(
      at(e, { at: n, node: o, getChildren: this.getNodeChildren, create: this._create })
    )), h(this, "_move", (e, n, o) => this.copy(dt(e, { indexPaths: n, to: o, getChildren: this.getNodeChildren, create: this._create }))), h(this, "_remove", (e, n) => this.copy(it(e, { indexPaths: n, getChildren: this.getNodeChildren, create: this._create }))), h(this, "replace", (e, n) => this._replace(this.rootNode, e, n)), h(this, "remove", (e) => this._remove(this.rootNode, e)), h(this, "insertBefore", (e, n) => this.getParentNode(e) ? this._insert(this.rootNode, e, n) : void 0), h(this, "insertAfter", (e, n) => {
      if (!this.getParentNode(e)) return;
      const r = [...e.slice(0, -1), e[e.length - 1] + 1];
      return this._insert(this.rootNode, r, n);
    }), h(this, "move", (e, n) => this._move(this.rootNode, e, n)), h(this, "filter", (e) => {
      const n = ze(this.rootNode, {
        predicate: e,
        getChildren: this.getNodeChildren,
        create: this._create
      });
      return this.copy(n);
    }), h(this, "toJSON", () => this.getValues(this.rootNode)), this.rootNode = s.rootNode;
  }
  getIndexPath(s) {
    if (Array.isArray(s)) {
      if (s.length === 0) return [];
      const e = [];
      let n = this.getNodeChildren(this.rootNode);
      for (let o = 0; o < s.length; o++) {
        const r = s[o], a = n.findIndex((i) => this.getNodeValue(i) === r);
        if (a === -1) break;
        if (e.push(a), o < s.length - 1) {
          const i = n[a];
          n = this.getNodeChildren(i);
        }
      }
      return e;
    } else
      return Ne(this.rootNode, {
        getChildren: this.getNodeChildren,
        predicate: (e) => this.getNodeValue(e) === s
      });
  }
}, j = {
  nodeToValue(t) {
    return typeof t == "string" ? t : $(t) && X(t, "value") ? t.value : "";
  },
  nodeToString(t) {
    return typeof t == "string" ? t : $(t) && X(t, "label") ? t.label : j.nodeToValue(t);
  },
  isNodeDisabled(t) {
    return $(t) && X(t, "disabled") ? !!t.disabled : !1;
  },
  nodeToChildren(t) {
    return t.children;
  },
  nodeToChildrenCount(t) {
    if ($(t) && X(t, "childrenCount")) return t.childrenCount;
  }
}, lt = Oe("tree-view").parts(
  "branch",
  "branchContent",
  "branchControl",
  "branchIndentGuide",
  "branchIndicator",
  "branchText",
  "branchTrigger",
  "item",
  "itemIndicator",
  "itemText",
  "label",
  "nodeCheckbox",
  "nodeRenameInput",
  "root",
  "tree"
), T = lt.build(), ie = (t) => new Se(t);
ie.empty = () => new Se({ rootNode: { children: [] } });
var ct = (t) => t.ids?.root ?? `tree:${t.id}:root`, Ee = (t) => t.ids?.label ?? `tree:${t.id}:label`, de = (t, s) => t.ids?.node?.(s) ?? `tree:${t.id}:node:${s}`, oe = (t) => t.ids?.tree ?? `tree:${t.id}:tree`, V = (t, s) => {
  s != null && t.getById(de(t, s))?.focus();
}, ke = (t, s) => `tree:${t.id}:rename-input:${s}`, me = (t, s) => t.getById(ke(t, s));
function Re(t, s, e) {
  const n = t.getNodeValue(s);
  if (!t.isBranchNode(s))
    return e.includes(n);
  const o = t.getDescendantValues(n), r = o.every((i) => e.includes(i)), a = o.some((i) => e.includes(i));
  return r ? !0 : a ? "indeterminate" : !1;
}
function ut(t, s, e) {
  const n = t.getDescendantValues(s), o = n.every((r) => e.includes(r));
  return O(o ? Z(e, ...n) : F(e, ...n));
}
function ht(t, s) {
  const e = /* @__PURE__ */ new Map();
  return t.visit({
    onEnter: (n) => {
      const o = t.getNodeValue(n), r = t.isBranchNode(n), a = Re(t, n, s);
      e.set(o, {
        type: r ? "branch" : "leaf",
        checked: a
      });
    }
  }), e;
}
function gt(t, s) {
  const { context: e, scope: n, computed: o, prop: r, send: a } = t, i = r("collection"), c = r("translations"), g = Array.from(e.get("expandedValue")), C = Array.from(e.get("selectedValue")), E = Array.from(e.get("checkedValue")), b = o("isTypingAhead"), y = e.get("focusedValue"), A = e.get("loadingStatus"), m = e.get("renamingValue"), S = ({ indexPath: l }) => i.getValuePath(l).slice(0, -1).some((u) => !g.includes(u)), R = i.getFirstNode(void 0, { skip: S }), B = R ? i.getNodeValue(R) : null;
  function v(l) {
    const { node: d, indexPath: u } = l, f = i.getNodeValue(d);
    return {
      id: de(n, f),
      value: f,
      indexPath: u,
      valuePath: i.getValuePath(u),
      disabled: !!d.disabled,
      focused: y == null ? B === f : y === f,
      selected: C.includes(f),
      expanded: g.includes(f),
      loading: A[f] === "loading",
      depth: u.length,
      isBranch: i.isBranchNode(d),
      renaming: m === f,
      get checked() {
        return Re(i, d, E);
      }
    };
  }
  return {
    collection: i,
    expandedValue: g,
    selectedValue: C,
    checkedValue: E,
    toggleChecked(l, d) {
      a({ type: "CHECKED.TOGGLE", value: l, isBranch: d });
    },
    setChecked(l) {
      a({ type: "CHECKED.SET", value: l });
    },
    clearChecked() {
      a({ type: "CHECKED.CLEAR" });
    },
    getCheckedMap() {
      return ht(i, E);
    },
    expand(l) {
      a({ type: l ? "BRANCH.EXPAND" : "EXPANDED.ALL", value: l });
    },
    collapse(l) {
      a({ type: l ? "BRANCH.COLLAPSE" : "EXPANDED.CLEAR", value: l });
    },
    deselect(l) {
      a({ type: l ? "NODE.DESELECT" : "SELECTED.CLEAR", value: l });
    },
    select(l) {
      a({ type: l ? "NODE.SELECT" : "SELECTED.ALL", value: l, isTrusted: !1 });
    },
    getVisibleNodes() {
      return o("visibleNodes");
    },
    focus(l) {
      V(n, l);
    },
    selectParent(l) {
      const d = i.getParentNode(l);
      if (!d) return;
      const u = F(C, i.getNodeValue(d));
      a({ type: "SELECTED.SET", value: u, src: "select.parent" });
    },
    expandParent(l) {
      const d = i.getParentNode(l);
      if (!d) return;
      const u = F(g, i.getNodeValue(d));
      a({ type: "EXPANDED.SET", value: u, src: "expand.parent" });
    },
    setExpandedValue(l) {
      const d = O(l);
      a({ type: "EXPANDED.SET", value: d });
    },
    setSelectedValue(l) {
      const d = O(l);
      a({ type: "SELECTED.SET", value: d });
    },
    startRenaming(l) {
      a({ type: "NODE.RENAME", value: l });
    },
    submitRenaming(l, d) {
      a({ type: "RENAME.SUBMIT", value: l, label: d });
    },
    cancelRenaming() {
      a({ type: "RENAME.CANCEL" });
    },
    getRootProps() {
      return s.element({
        ...T.root.attrs,
        id: ct(n),
        dir: r("dir")
      });
    },
    getLabelProps() {
      return s.element({
        ...T.label.attrs,
        id: Ee(n),
        dir: r("dir")
      });
    },
    getTreeProps() {
      return s.element({
        ...T.tree.attrs,
        id: oe(n),
        dir: r("dir"),
        role: "tree",
        "aria-label": c.treeLabel,
        "aria-labelledby": Ee(n),
        "aria-multiselectable": r("selectionMode") === "multiple" || void 0,
        tabIndex: -1,
        onKeyDown(l) {
          if (l.defaultPrevented || ge(l)) return;
          const d = _e(l);
          if (Ke(d)) return;
          const u = d?.closest("[data-part=branch-control], [data-part=item]");
          if (!u) return;
          const f = u.dataset.value;
          if (f == null) {
            console.warn("[zag-js/tree-view] Node id not found for node", u);
            return;
          }
          const _ = u.matches("[data-part=branch-control]"), W = {
            ArrowDown(p) {
              w(p) || (p.preventDefault(), a({ type: "NODE.ARROW_DOWN", id: f, shiftKey: p.shiftKey }));
            },
            ArrowUp(p) {
              w(p) || (p.preventDefault(), a({ type: "NODE.ARROW_UP", id: f, shiftKey: p.shiftKey }));
            },
            ArrowLeft(p) {
              w(p) || u.dataset.disabled || (p.preventDefault(), a({ type: _ ? "BRANCH_NODE.ARROW_LEFT" : "NODE.ARROW_LEFT", id: f }));
            },
            ArrowRight(p) {
              !_ || u.dataset.disabled || (p.preventDefault(), a({ type: "BRANCH_NODE.ARROW_RIGHT", id: f }));
            },
            Home(p) {
              w(p) || (p.preventDefault(), a({ type: "NODE.HOME", id: f, shiftKey: p.shiftKey }));
            },
            End(p) {
              w(p) || (p.preventDefault(), a({ type: "NODE.END", id: f, shiftKey: p.shiftKey }));
            },
            Space(p) {
              u.dataset.disabled || (b ? a({ type: "TREE.TYPEAHEAD", key: p.key }) : W.Enter?.(p));
            },
            Enter(p) {
              u.dataset.disabled || G(d) && w(p) || (a({ type: _ ? "BRANCH_NODE.CLICK" : "NODE.CLICK", id: f, src: "keyboard" }), G(d) || p.preventDefault());
            },
            "*"(p) {
              u.dataset.disabled || (p.preventDefault(), a({ type: "SIBLINGS.EXPAND", id: f }));
            },
            a(p) {
              !p.metaKey || u.dataset.disabled || (p.preventDefault(), a({ type: "SELECTED.ALL", moveFocus: !0 }));
            },
            F2(p) {
              if (u.dataset.disabled) return;
              const ce = r("canRename");
              if (!ce) return;
              const z = i.getIndexPath(f);
              if (z) {
                const ue = i.at(z);
                if (ue && !ce(ue, z))
                  return;
              }
              p.preventDefault(), a({ type: "NODE.RENAME", value: f });
            }
          }, Pe = Me(l, { dir: r("dir") }), le = W[Pe];
          if (le) {
            le(l);
            return;
          }
          re.isValidEvent(l) && (a({ type: "TREE.TYPEAHEAD", key: l.key, id: f }), l.preventDefault());
        }
      });
    },
    getNodeState: v,
    getItemProps(l) {
      const d = v(l);
      return s.element({
        ...T.item.attrs,
        id: d.id,
        dir: r("dir"),
        "data-ownedby": oe(n),
        "data-path": l.indexPath.join("/"),
        "data-value": d.value,
        tabIndex: d.focused ? 0 : -1,
        "data-focus": N(d.focused),
        role: "treeitem",
        "aria-current": d.selected ? "true" : void 0,
        "aria-selected": d.disabled ? void 0 : d.selected,
        "data-selected": N(d.selected),
        "aria-disabled": U(d.disabled),
        "data-disabled": N(d.disabled),
        "data-renaming": N(d.renaming),
        "data-checked": N(d.checked === !0),
        "data-indeterminate": N(d.checked === "indeterminate"),
        "aria-level": d.depth,
        "data-depth": d.depth,
        style: {
          "--depth": d.depth
        },
        onFocus(u) {
          u.stopPropagation(), a({ type: "NODE.FOCUS", id: d.value });
        },
        onClick(u) {
          if (d.disabled || !ee(u) || G(u.currentTarget) && w(u)) return;
          const f = u.metaKey || u.ctrlKey;
          a({ type: "NODE.CLICK", id: d.value, shiftKey: u.shiftKey, ctrlKey: f }), u.stopPropagation(), G(u.currentTarget) || u.preventDefault();
        }
      });
    },
    getItemTextProps(l) {
      const d = v(l);
      return s.element({
        ...T.itemText.attrs,
        "data-disabled": N(d.disabled),
        "data-selected": N(d.selected),
        "data-focus": N(d.focused)
      });
    },
    getItemIndicatorProps(l) {
      const d = v(l);
      return s.element({
        ...T.itemIndicator.attrs,
        "aria-hidden": !0,
        "data-disabled": N(d.disabled),
        "data-selected": N(d.selected),
        "data-focus": N(d.focused),
        hidden: !d.selected
      });
    },
    getBranchProps(l) {
      const d = v(l);
      return s.element({
        ...T.branch.attrs,
        "data-depth": d.depth,
        dir: r("dir"),
        "data-branch": d.value,
        role: "treeitem",
        "data-ownedby": oe(n),
        "data-value": d.value,
        "aria-level": d.depth,
        "aria-selected": d.disabled ? void 0 : d.selected,
        "data-path": l.indexPath.join("/"),
        "data-selected": N(d.selected),
        "aria-expanded": d.expanded,
        "data-state": d.expanded ? "open" : "closed",
        "aria-disabled": U(d.disabled),
        "data-disabled": N(d.disabled),
        "data-loading": N(d.loading),
        "aria-busy": U(d.loading),
        style: {
          "--depth": d.depth
        }
      });
    },
    getBranchIndicatorProps(l) {
      const d = v(l);
      return s.element({
        ...T.branchIndicator.attrs,
        "aria-hidden": !0,
        "data-state": d.expanded ? "open" : "closed",
        "data-disabled": N(d.disabled),
        "data-selected": N(d.selected),
        "data-focus": N(d.focused),
        "data-loading": N(d.loading)
      });
    },
    getBranchTriggerProps(l) {
      const d = v(l);
      return s.element({
        ...T.branchTrigger.attrs,
        role: "button",
        dir: r("dir"),
        "data-disabled": N(d.disabled),
        "data-state": d.expanded ? "open" : "closed",
        "data-value": d.value,
        "data-loading": N(d.loading),
        disabled: d.loading,
        onClick(u) {
          d.disabled || d.loading || (a({ type: "BRANCH_TOGGLE.CLICK", id: d.value }), u.stopPropagation());
        }
      });
    },
    getBranchControlProps(l) {
      const d = v(l);
      return s.element({
        ...T.branchControl.attrs,
        role: "button",
        id: d.id,
        dir: r("dir"),
        tabIndex: d.focused ? 0 : -1,
        "data-path": l.indexPath.join("/"),
        "data-state": d.expanded ? "open" : "closed",
        "data-disabled": N(d.disabled),
        "data-selected": N(d.selected),
        "data-focus": N(d.focused),
        "data-renaming": N(d.renaming),
        "data-checked": N(d.checked === !0),
        "data-indeterminate": N(d.checked === "indeterminate"),
        "data-value": d.value,
        "data-depth": d.depth,
        "data-loading": N(d.loading),
        "aria-busy": U(d.loading),
        onFocus(u) {
          a({ type: "NODE.FOCUS", id: d.value }), u.stopPropagation();
        },
        onClick(u) {
          if (d.disabled || d.loading || !ee(u) || G(u.currentTarget) && w(u)) return;
          const f = u.metaKey || u.ctrlKey;
          a({ type: "BRANCH_NODE.CLICK", id: d.value, shiftKey: u.shiftKey, ctrlKey: f }), u.stopPropagation();
        }
      });
    },
    getBranchTextProps(l) {
      const d = v(l);
      return s.element({
        ...T.branchText.attrs,
        dir: r("dir"),
        "data-disabled": N(d.disabled),
        "data-state": d.expanded ? "open" : "closed",
        "data-loading": N(d.loading)
      });
    },
    getBranchContentProps(l) {
      const d = v(l);
      return s.element({
        ...T.branchContent.attrs,
        role: "group",
        dir: r("dir"),
        "data-state": d.expanded ? "open" : "closed",
        "data-depth": d.depth,
        "data-path": l.indexPath.join("/"),
        "data-value": d.value,
        hidden: !d.expanded
      });
    },
    getBranchIndentGuideProps(l) {
      const d = v(l);
      return s.element({
        ...T.branchIndentGuide.attrs,
        "data-depth": d.depth
      });
    },
    getNodeCheckboxProps(l) {
      const d = v(l), u = d.checked;
      return s.element({
        ...T.nodeCheckbox.attrs,
        tabIndex: -1,
        role: "checkbox",
        "data-state": u === !0 ? "checked" : u === !1 ? "unchecked" : "indeterminate",
        "aria-checked": u === !0 ? "true" : u === !1 ? "false" : "mixed",
        "data-disabled": N(d.disabled),
        onClick(f) {
          if (f.defaultPrevented || d.disabled || !ee(f)) return;
          a({ type: "CHECKED.TOGGLE", value: d.value, isBranch: d.isBranch }), f.stopPropagation(), f.currentTarget.closest("[role=treeitem]")?.focus({ preventScroll: !0 });
        }
      });
    },
    getNodeRenameInputProps(l) {
      const d = v(l);
      return s.input({
        ...T.nodeRenameInput.attrs,
        id: ke(n, d.value),
        type: "text",
        "aria-label": c.renameInputLabel,
        hidden: !d.renaming,
        onKeyDown(u) {
          ge(u) || (u.key === "Escape" && (a({ type: "RENAME.CANCEL" }), u.preventDefault()), u.key === "Enter" && (a({ type: "RENAME.SUBMIT", label: u.currentTarget.value }), u.preventDefault()), u.stopPropagation());
        },
        onBlur(u) {
          a({ type: "RENAME.SUBMIT", label: u.currentTarget.value });
        }
      });
    }
  };
}
function Y(t, s) {
  const { context: e, prop: n, refs: o } = t;
  if (!n("loadChildren")) {
    e.set("expandedValue", (m) => O(F(m, ...s)));
    return;
  }
  const r = e.get("loadingStatus"), [a, i] = fe(s, (m) => r[m] === "loaded");
  if (a.length > 0 && e.set("expandedValue", (m) => O(F(m, ...a))), i.length === 0) return;
  const c = n("collection"), [g, C] = fe(i, (m) => {
    const S = c.findNode(m);
    return c.getNodeChildren(S).length > 0;
  });
  if (g.length > 0 && e.set("expandedValue", (m) => O(F(m, ...g))), C.length === 0) return;
  e.set("loadingStatus", (m) => ({
    ...m,
    ...C.reduce((S, R) => ({ ...S, [R]: "loading" }), {})
  }));
  const E = C.map((m) => {
    const S = c.getIndexPath(m), R = c.getValuePath(S), B = c.findNode(m);
    return { id: m, indexPath: S, valuePath: R, node: B };
  }), b = o.get("pendingAborts"), y = n("loadChildren");
  Fe(y, () => "[zag-js/tree-view] `loadChildren` is required for async expansion");
  const A = E.map(({ id: m, indexPath: S, valuePath: R, node: B }) => {
    const v = b.get(m);
    v && (v.abort(), b.delete(m));
    const l = new AbortController();
    return b.set(m, l), y({
      valuePath: R,
      indexPath: S,
      node: B,
      signal: l.signal
    });
  });
  Promise.allSettled(A).then((m) => {
    const S = [], R = [], B = e.get("loadingStatus");
    let v = n("collection");
    m.forEach((l, d) => {
      const { id: u, indexPath: f, node: _, valuePath: W } = E[d];
      l.status === "fulfilled" ? (B[u] = "loaded", S.push(u), v = v.replace(f, { ..._, children: l.value })) : (b.delete(u), Reflect.deleteProperty(B, u), R.push({ node: _, error: l.reason, indexPath: f, valuePath: W }));
    }), e.set("loadingStatus", B), S.length && (e.set("expandedValue", (l) => O(F(l, ...S))), n("onLoadChildrenComplete")?.({ collection: v })), R.length && n("onLoadChildrenError")?.({ nodes: R });
  });
}
function D(t) {
  const { prop: s, context: e } = t;
  return function({ indexPath: o }) {
    return s("collection").getValuePath(o).slice(0, -1).some((a) => !e.get("expandedValue").includes(a));
  };
}
var { and: I } = Ge(), ft = He({
  props({ props: t }) {
    return {
      selectionMode: "single",
      collection: ie.empty(),
      typeahead: !0,
      expandOnClick: !0,
      defaultExpandedValue: [],
      defaultSelectedValue: [],
      ...t,
      translations: {
        treeLabel: "Tree View",
        renameInputLabel: "Rename tree item",
        ...t.translations
      }
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: t, bindable: s, getContext: e }) {
    return {
      expandedValue: s(() => ({
        defaultValue: t("defaultExpandedValue"),
        value: t("expandedValue"),
        isEqual: J,
        onChange(n) {
          const r = e().get("focusedValue");
          t("onExpandedChange")?.({
            expandedValue: n,
            focusedValue: r,
            get expandedNodes() {
              return t("collection").findNodes(n);
            }
          });
        }
      })),
      selectedValue: s(() => ({
        defaultValue: t("defaultSelectedValue"),
        value: t("selectedValue"),
        isEqual: J,
        onChange(n) {
          const r = e().get("focusedValue");
          t("onSelectionChange")?.({
            selectedValue: n,
            focusedValue: r,
            get selectedNodes() {
              return t("collection").findNodes(n);
            }
          });
        }
      })),
      focusedValue: s(() => ({
        defaultValue: t("defaultFocusedValue") || null,
        value: t("focusedValue"),
        onChange(n) {
          t("onFocusChange")?.({
            focusedValue: n,
            get focusedNode() {
              return n ? t("collection").findNode(n) : null;
            }
          });
        }
      })),
      loadingStatus: s(() => ({
        defaultValue: {}
      })),
      checkedValue: s(() => ({
        defaultValue: t("defaultCheckedValue") || [],
        value: t("checkedValue"),
        isEqual: J,
        onChange(n) {
          t("onCheckedChange")?.({ checkedValue: n });
        }
      })),
      renamingValue: s(() => ({
        sync: !0,
        defaultValue: null
      }))
    };
  },
  refs() {
    return {
      typeaheadState: { ...re.defaultOptions },
      pendingAborts: /* @__PURE__ */ new Map()
    };
  },
  computed: {
    isMultipleSelection: ({ prop: t }) => t("selectionMode") === "multiple",
    isTypingAhead: ({ refs: t }) => t.get("typeaheadState").keysSoFar.length > 0,
    visibleNodes: ({ prop: t, context: s }) => {
      const e = [];
      return t("collection").visit({
        skip: D({ prop: t, context: s }),
        onEnter: (n, o) => {
          e.push({ node: n, indexPath: o });
        }
      }), e;
    }
  },
  on: {
    "EXPANDED.SET": {
      actions: ["setExpanded"]
    },
    "EXPANDED.CLEAR": {
      actions: ["clearExpanded"]
    },
    "EXPANDED.ALL": {
      actions: ["expandAllBranches"]
    },
    "BRANCH.EXPAND": {
      actions: ["expandBranches"]
    },
    "BRANCH.COLLAPSE": {
      actions: ["collapseBranches"]
    },
    "SELECTED.SET": {
      actions: ["setSelected"]
    },
    "SELECTED.ALL": [
      {
        guard: I("isMultipleSelection", "moveFocus"),
        actions: ["selectAllNodes", "focusTreeLastNode"]
      },
      {
        guard: "isMultipleSelection",
        actions: ["selectAllNodes"]
      }
    ],
    "SELECTED.CLEAR": {
      actions: ["clearSelected"]
    },
    "NODE.SELECT": {
      actions: ["selectNode"]
    },
    "NODE.DESELECT": {
      actions: ["deselectNode"]
    },
    "CHECKED.TOGGLE": {
      actions: ["toggleChecked"]
    },
    "CHECKED.SET": {
      actions: ["setChecked"]
    },
    "CHECKED.CLEAR": {
      actions: ["clearChecked"]
    },
    "NODE.FOCUS": {
      actions: ["setFocusedNode"]
    },
    "NODE.ARROW_DOWN": [
      {
        guard: I("isShiftKey", "isMultipleSelection"),
        actions: ["focusTreeNextNode", "extendSelectionToNextNode"]
      },
      {
        actions: ["focusTreeNextNode"]
      }
    ],
    "NODE.ARROW_UP": [
      {
        guard: I("isShiftKey", "isMultipleSelection"),
        actions: ["focusTreePrevNode", "extendSelectionToPrevNode"]
      },
      {
        actions: ["focusTreePrevNode"]
      }
    ],
    "NODE.ARROW_LEFT": {
      actions: ["focusBranchNode"]
    },
    "BRANCH_NODE.ARROW_LEFT": [
      {
        guard: "isBranchExpanded",
        actions: ["collapseBranch"]
      },
      {
        actions: ["focusBranchNode"]
      }
    ],
    "BRANCH_NODE.ARROW_RIGHT": [
      {
        guard: I("isBranchFocused", "isBranchExpanded"),
        actions: ["focusBranchFirstNode"]
      },
      {
        actions: ["expandBranch"]
      }
    ],
    "SIBLINGS.EXPAND": {
      actions: ["expandSiblingBranches"]
    },
    "NODE.HOME": [
      {
        guard: I("isShiftKey", "isMultipleSelection"),
        actions: ["extendSelectionToFirstNode", "focusTreeFirstNode"]
      },
      {
        actions: ["focusTreeFirstNode"]
      }
    ],
    "NODE.END": [
      {
        guard: I("isShiftKey", "isMultipleSelection"),
        actions: ["extendSelectionToLastNode", "focusTreeLastNode"]
      },
      {
        actions: ["focusTreeLastNode"]
      }
    ],
    "NODE.CLICK": [
      {
        guard: I("isCtrlKey", "isMultipleSelection"),
        actions: ["toggleNodeSelection"]
      },
      {
        guard: I("isShiftKey", "isMultipleSelection"),
        actions: ["extendSelectionToNode"]
      },
      {
        actions: ["selectNode"]
      }
    ],
    "BRANCH_NODE.CLICK": [
      {
        guard: I("isCtrlKey", "isMultipleSelection"),
        actions: ["toggleNodeSelection"]
      },
      {
        guard: I("isShiftKey", "isMultipleSelection"),
        actions: ["extendSelectionToNode"]
      },
      {
        guard: "expandOnClick",
        actions: ["selectNode", "toggleBranchNode"]
      },
      {
        actions: ["selectNode"]
      }
    ],
    "BRANCH_TOGGLE.CLICK": {
      actions: ["toggleBranchNode"]
    },
    "TREE.TYPEAHEAD": {
      actions: ["focusMatchedNode"]
    }
  },
  exit: ["clearPendingAborts"],
  states: {
    idle: {
      on: {
        "NODE.RENAME": {
          target: "renaming",
          actions: ["setRenamingValue"]
        }
      }
    },
    renaming: {
      entry: ["syncRenameInput", "focusRenameInput"],
      on: {
        "RENAME.SUBMIT": {
          guard: "isRenameLabelValid",
          target: "idle",
          actions: ["submitRenaming"]
        },
        "RENAME.CANCEL": {
          target: "idle",
          actions: ["cancelRenaming"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isBranchFocused: ({ context: t, event: s }) => t.get("focusedValue") === s.id,
      isBranchExpanded: ({ context: t, event: s }) => t.get("expandedValue").includes(s.id),
      isShiftKey: ({ event: t }) => t.shiftKey,
      isCtrlKey: ({ event: t }) => t.ctrlKey,
      hasSelectedItems: ({ context: t }) => t.get("selectedValue").length > 0,
      isMultipleSelection: ({ prop: t }) => t("selectionMode") === "multiple",
      moveFocus: ({ event: t }) => !!t.moveFocus,
      expandOnClick: ({ prop: t }) => !!t("expandOnClick"),
      isRenameLabelValid: ({ event: t }) => t.label.trim() !== ""
    },
    actions: {
      selectNode({ context: t, event: s }) {
        const e = s.id || s.value;
        t.set("selectedValue", (n) => e == null ? n : !s.isTrusted && q(e) ? n.concat(...e) : [q(e) ? je(e) : e].filter(Boolean));
      },
      deselectNode({ context: t, event: s }) {
        const e = se(s.id || s.value);
        t.set("selectedValue", (n) => Z(n, ...e));
      },
      setFocusedNode({ context: t, event: s }) {
        t.set("focusedValue", s.id);
      },
      clearFocusedNode({ context: t }) {
        t.set("focusedValue", null);
      },
      clearSelectedItem({ context: t }) {
        t.set("selectedValue", []);
      },
      toggleBranchNode({ context: t, event: s, action: e }) {
        const n = t.get("expandedValue").includes(s.id);
        e(n ? ["collapseBranch"] : ["expandBranch"]);
      },
      expandBranch(t) {
        const { event: s } = t;
        Y(t, [s.id]);
      },
      expandBranches(t) {
        const { context: s, event: e } = t, n = se(e.value);
        Y(t, ne(n, s.get("expandedValue")));
      },
      collapseBranch({ context: t, event: s }) {
        t.set("expandedValue", (e) => Z(e, s.id));
      },
      collapseBranches(t) {
        const { context: s, event: e } = t, n = se(e.value);
        s.set("expandedValue", (o) => Z(o, ...n));
      },
      setExpanded({ context: t, event: s }) {
        q(s.value) && t.set("expandedValue", s.value);
      },
      clearExpanded({ context: t }) {
        t.set("expandedValue", []);
      },
      setSelected({ context: t, event: s }) {
        q(s.value) && t.set("selectedValue", s.value);
      },
      clearSelected({ context: t }) {
        t.set("selectedValue", []);
      },
      focusTreeFirstNode(t) {
        const { prop: s, scope: e } = t, n = s("collection"), o = n.getFirstNode(void 0, { skip: D(t) });
        if (!o) return;
        const r = n.getNodeValue(o);
        M(t, r) ? K(() => V(e, r)) : V(e, r);
      },
      focusTreeLastNode(t) {
        const { prop: s, scope: e } = t, n = s("collection"), o = n.getLastNode(void 0, { skip: D(t) }), r = n.getNodeValue(o);
        M(t, r) ? K(() => V(e, r)) : V(e, r);
      },
      focusBranchFirstNode(t) {
        const { event: s, prop: e, scope: n } = t, o = e("collection"), r = o.findNode(s.id), a = o.getFirstNode(r, { skip: D(t) });
        if (!a) return;
        const i = o.getNodeValue(a);
        M(t, i) ? K(() => V(n, i)) : V(n, i);
      },
      focusTreeNextNode(t) {
        const { event: s, prop: e, scope: n } = t, o = e("collection"), r = o.getNextNode(s.id, { skip: D(t) });
        if (!r) return;
        const a = o.getNodeValue(r);
        M(t, a) ? K(() => V(n, a)) : V(n, a);
      },
      focusTreePrevNode(t) {
        const { event: s, prop: e, scope: n } = t, o = e("collection"), r = o.getPreviousNode(s.id, { skip: D(t) });
        if (!r) return;
        const a = o.getNodeValue(r);
        M(t, a) ? K(() => V(n, a)) : V(n, a);
      },
      focusBranchNode(t) {
        const { event: s, prop: e, scope: n } = t, o = e("collection"), r = o.getParentNode(s.id), a = r ? o.getNodeValue(r) : void 0;
        if (!a) return;
        M(t, a) ? K(() => V(n, a)) : V(n, a);
      },
      selectAllNodes({ context: t, prop: s }) {
        t.set("selectedValue", s("collection").getValues());
      },
      focusMatchedNode(t) {
        const { context: s, prop: e, refs: n, event: o, scope: r, computed: a } = t, c = a("visibleNodes").map(({ node: E }) => ({
          textContent: e("collection").stringifyNode(E),
          id: e("collection").getNodeValue(E)
        })), g = re(c, {
          state: n.get("typeaheadState"),
          activeId: s.get("focusedValue"),
          key: o.key
        });
        if (!g?.id) return;
        M(t, g.id) ? K(() => V(r, g.id)) : V(r, g.id);
      },
      toggleNodeSelection({ context: t, event: s }) {
        const e = pe(t.get("selectedValue"), s.id);
        t.set("selectedValue", e);
      },
      expandAllBranches(t) {
        const { context: s, prop: e } = t, n = e("collection").getBranchValues(), o = ne(n, s.get("expandedValue"));
        Y(t, o);
      },
      expandSiblingBranches(t) {
        const { context: s, event: e, prop: n } = t, o = n("collection"), r = o.getIndexPath(e.id);
        if (!r) return;
        const i = o.getSiblingNodes(r).map((g) => o.getNodeValue(g)), c = ne(i, s.get("expandedValue"));
        Y(t, c);
      },
      extendSelectionToNode(t) {
        const { context: s, event: e, prop: n, computed: o } = t, r = n("collection"), a = te(s.get("selectedValue")) || r.getNodeValue(r.getFirstNode()), i = e.id;
        let c = [a, i], g = 0;
        o("visibleNodes").forEach(({ node: E }) => {
          const b = r.getNodeValue(E);
          g === 1 && c.push(b), (b === a || b === i) && g++;
        }), s.set("selectedValue", O(c));
      },
      extendSelectionToNextNode(t) {
        const { context: s, event: e, prop: n } = t, o = n("collection"), r = o.getNextNode(e.id, { skip: D(t) });
        if (!r) return;
        const a = new Set(s.get("selectedValue")), i = o.getNodeValue(r);
        i != null && (a.has(e.id) && a.has(i) ? a.delete(e.id) : a.has(i) || a.add(i), s.set("selectedValue", Array.from(a)));
      },
      extendSelectionToPrevNode(t) {
        const { context: s, event: e, prop: n } = t, o = n("collection"), r = o.getPreviousNode(e.id, { skip: D(t) });
        if (!r) return;
        const a = new Set(s.get("selectedValue")), i = o.getNodeValue(r);
        i != null && (a.has(e.id) && a.has(i) ? a.delete(e.id) : a.has(i) || a.add(i), s.set("selectedValue", Array.from(a)));
      },
      extendSelectionToFirstNode(t) {
        const { context: s, prop: e } = t, n = e("collection"), o = te(s.get("selectedValue")), r = [];
        n.visit({
          skip: D(t),
          onEnter: (a) => {
            const i = n.getNodeValue(a);
            if (r.push(i), i === o)
              return "stop";
          }
        }), s.set("selectedValue", r);
      },
      extendSelectionToLastNode(t) {
        const { context: s, prop: e } = t, n = e("collection"), o = te(s.get("selectedValue")), r = [];
        let a = !1;
        n.visit({
          skip: D(t),
          onEnter: (i) => {
            const c = n.getNodeValue(i);
            c === o && (a = !0), a && r.push(c);
          }
        }), s.set("selectedValue", r);
      },
      clearPendingAborts({ refs: t }) {
        const s = t.get("pendingAborts");
        s.forEach((e) => e.abort()), s.clear();
      },
      toggleChecked({ context: t, event: s, prop: e }) {
        const n = e("collection");
        t.set(
          "checkedValue",
          (o) => s.isBranch ? ut(n, s.value, o) : pe(o, s.value)
        );
      },
      setChecked({ context: t, event: s }) {
        t.set("checkedValue", s.value);
      },
      clearChecked({ context: t }) {
        t.set("checkedValue", []);
      },
      setRenamingValue({ context: t, event: s, prop: e }) {
        t.set("renamingValue", s.value);
        const n = e("onRenameStart");
        if (n) {
          const o = e("collection"), r = o.getIndexPath(s.value);
          if (r) {
            const a = o.at(r);
            a && n({
              value: s.value,
              node: a,
              indexPath: r
            });
          }
        }
      },
      submitRenaming({ context: t, event: s, prop: e, scope: n }) {
        const o = t.get("renamingValue");
        if (!o) return;
        const a = e("collection").getIndexPath(o);
        if (!a) return;
        const i = s.label.trim(), c = e("onBeforeRename");
        if (c && !c({
          value: o,
          label: i,
          indexPath: a
        })) {
          t.set("renamingValue", null), V(n, o);
          return;
        }
        e("onRenameComplete")?.({
          value: o,
          label: i,
          indexPath: a
        }), t.set("renamingValue", null), V(n, o);
      },
      cancelRenaming({ context: t, scope: s }) {
        const e = t.get("renamingValue");
        t.set("renamingValue", null), e && V(s, e);
      },
      syncRenameInput({ context: t, scope: s, prop: e }) {
        const n = t.get("renamingValue");
        if (!n) return;
        const o = e("collection"), r = o.findNode(n);
        if (!r) return;
        const a = o.stringifyNode(r), i = me(s, n);
        $e(i, a);
      },
      focusRenameInput({ context: t, scope: s }) {
        const e = t.get("renamingValue");
        if (!e) return;
        const n = me(s, e);
        n && (n.focus(), n.select());
      }
    }
  }
});
function M(t, s) {
  const { prop: e, scope: n, computed: o } = t, r = e("scrollToIndexFn");
  if (!r) return !1;
  const a = e("collection"), i = o("visibleNodes");
  for (let c = 0; c < i.length; c++) {
    const { node: g, indexPath: C } = i[c];
    if (a.getNodeValue(g) === s)
      return r({
        index: c,
        node: g,
        indexPath: C,
        getElement: () => n.getById(de(n, s))
      }), !0;
  }
  return !1;
}
const L = Ie.tree_view, H = Array, bt = De("TreeView", "div", {
  recipe: L.root,
  props: {
    id: String,
    items: { type: Array, required: !0 },
    label: String,
    selectionMode: { type: String, default: "single" },
    withCheckboxes: Boolean,
    expanded: H,
    defaultExpanded: H,
    selected: H,
    defaultSelected: H,
    checked: H,
    defaultChecked: H
  },
  emits: {
    "update:expanded": (t) => !0,
    "update:selected": (t) => !0,
    "update:checked": (t) => !0
  },
  setup(t, { emit: s }) {
    const e = Xe(
      () => ie({
        rootNode: { value: "ROOT", label: "", children: t.items },
        nodeToValue: (i) => i.value,
        nodeToString: (i) => i.label,
        nodeToChildren: (i) => i.children ?? [],
        isNodeDisabled: (i) => i.disabled === !0
      })
    ), { api: n } = We(ft, gt, () => ({
      id: t.id,
      collection: e.value,
      selectionMode: t.selectionMode,
      expandedValue: t.expanded,
      defaultExpandedValue: t.defaultExpanded,
      selectedValue: t.selected,
      defaultSelectedValue: t.defaultSelected,
      checkedValue: t.checked,
      defaultCheckedValue: t.defaultChecked,
      onExpandedChange: ({ expandedValue: i }) => s("update:expanded", i),
      onSelectionChange: ({ selectedValue: i }) => s("update:selected", i),
      onCheckedChange: ({ checkedValue: i }) => s("update:checked", i)
    })), o = (i) => {
      if (!i.icon) return null;
      const c = i.icon === "file" ? [Be()] : [
        x("span", { class: "group-data-[state=open]:hidden" }, [Le()]),
        x("span", { class: "hidden group-data-[state=open]:block" }, [we()])
      ];
      return x("span", { class: "shrink-0 text-muted-foreground" }, c);
    }, r = (i, c) => {
      const g = { node: i, indexPath: c }, C = !!i.children, { checked: E } = n.value.getNodeState(g), b = t.withCheckboxes ? { "aria-checked": E === "indeterminate" ? "mixed" : E } : {}, y = (...A) => x("div", {
        class: L.root_indent_base.base,
        style: { "--wabi-tv-pad": `calc(${c.length - 1} * 1rem + ${C ? "0.5rem" : "1.75rem"})` }
      }, [
        t.withCheckboxes && // Mouse only: the state is on the treeitem and Space toggles it. A
        // checkbox role here would nest it inside the row's button.
        x("span", P(n.value.getNodeCheckboxProps(g), { role: null, tabIndex: null, "aria-checked": null, "aria-hidden": "true", class: L.checkbox.base }), [
          x("span", { class: "hidden group-data-[state=checked]/cb:block" }, [he("h-3.5 w-3.5")]),
          x("span", { class: "hidden h-0.5 w-2 rounded bg-current group-data-[state=indeterminate]/cb:block" })
        ]),
        ...A
      ]);
      return C ? x("div", P(n.value.getBranchProps(g), b, { key: i.value }), [
        x("div", P(n.value.getBranchControlProps(g), { class: L.root_row_base.base }), [
          y(
            // The row itself is the keyboard target; this is only a mouse affordance.
            x("span", P(n.value.getBranchTriggerProps(g), { role: null, "aria-hidden": "true", class: L.branch_trigger.base }), [
              x("span", P(n.value.getBranchIndicatorProps(g), { class: L.branch_indicator.base }), [Ae("h-3.5 w-3.5")])
            ]),
            o(i),
            x("span", P(n.value.getBranchTextProps(g), { class: "truncate" }), i.label)
          )
        ]),
        x(
          "div",
          P(n.value.getBranchContentProps(g), { class: "space-y-0.5" }),
          i.children.map((A, m) => r(A, [...c, m]))
        )
      ]) : x("div", P(n.value.getItemProps(g), b, { key: i.value, class: L.root_row_base.base }), [
        y(
          o(i),
          x("span", P(n.value.getItemTextProps(g), { class: "truncate" }), i.label),
          x("span", P(n.value.getItemIndicatorProps(g), { class: L.item_indicator.base }), [he("h-3.5 w-3.5")])
        )
      ]);
    }, a = (i) => {
      const c = i.target.closest("[data-part=branch-control], [data-part=item]");
      !t.withCheckboxes || i.key !== " " || !c || "disabled" in c.dataset || (i.preventDefault(), n.value.toggleChecked(c.dataset.value, c.dataset.part === "branch-control"));
    };
    return () => ({
      attrs: n.value.getRootProps(),
      children: [
        t.label && x("div", P(n.value.getLabelProps(), { class: L.label.base }), t.label),
        x("div", P({ onKeydown: a }, n.value.getTreeProps(), { class: "space-y-0.5" }), t.items.map((i, c) => r(i, [c])))
      ]
    });
  }
});
export {
  bt as T
};
