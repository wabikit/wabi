import { p as he, m as F, a as Ae, r as B } from "./part-Bb0-4wn7.js";
import { h as $, c as ve, v as ye, ar as Ce, i as W, C as De, X as Le, d as m, J as Ie, A as Fe, a as Y, B as J, k as Oe, M as Ee, _ as $e, g as we, S as Ue, as as Me, at as ke, R as _e, o as Ne, F as Be } from "./zag-QztyoWie.js";
import { r as Q, k as ee, h as A, l as He } from "./mount-SnJmq5X-.js";
import { r as w, w as Ge, c as k, d as We, e as qe, i as je, f as Ke, h as Ze, j as ie } from "./number-Dc8z7wwU.js";
import { r as V } from "./raf-BdJpLtVt.js";
import { s as ze, t as Xe, d as Ye } from "./form-DogVZcYI.js";
import { a as Je } from "./mutation-observer-CTEZUOeE.js";
import { m as se } from "./memo-DtOY9Z66.js";
import { q as Qe } from "./query-Z7RvwDG0.js";
import { s as le } from "./caret-CjTRDlTZ.js";
import { v as et } from "./visually-hidden-D4zWbAmo.js";
function tt(e, t) {
  const n = e.body, r = "pointerLockElement" in e || "mozPointerLockElement" in e, i = () => !!e.pointerLockElement;
  function a() {
  }
  function s(u) {
    i(), console.error("PointerLock error occurred:", u), e.exitPointerLock();
  }
  if (!r) return;
  try {
    n.requestPointerLock();
  } catch {
  }
  const c = [
    $(e, "pointerlockchange", a, !1),
    $(e, "pointerlockerror", s, !1)
  ];
  return () => {
    c.forEach((u) => u()), e.exitPointerLock();
  };
}
var nt = ve("numberInput").parts(
  "root",
  "label",
  "input",
  "control",
  "valueText",
  "incrementTrigger",
  "decrementTrigger",
  "scrubber"
), P = nt.build();
function te(e, t) {
  if (!(!e || !t.isActiveElement(e)))
    try {
      const { selectionStart: n, selectionEnd: r, value: i } = e;
      return n == null || r == null ? void 0 : { start: n, end: r, value: i };
    } catch {
      return;
    }
}
function rt(e, t, n) {
  if (!(!e || !n.isActiveElement(e))) {
    if (!t) {
      const r = e.value.length;
      e.setSelectionRange(r, r);
      return;
    }
    try {
      const r = e.value, { start: i, end: a, value: s } = t;
      if (r === s) {
        e.setSelectionRange(i, a);
        return;
      }
      const c = oe(s, r, i), u = i === a ? c : oe(s, r, a), d = Math.max(0, Math.min(c, r.length)), g = Math.max(d, Math.min(u, r.length));
      e.setSelectionRange(d, g);
    } catch {
      const r = e.value.length;
      e.setSelectionRange(r, r);
    }
  }
}
function oe(e, t, n) {
  const r = e.slice(0, n), i = e.slice(n);
  let a = 0;
  const s = Math.min(r.length, t.length);
  for (let d = 0; d < s && r[d] === t[d]; d++)
    a = d + 1;
  let c = 0;
  const u = Math.min(i.length, t.length - a);
  for (let d = 0; d < u; d++) {
    const g = i.length - 1 - d, b = t.length - 1 - d;
    if (i[g] === t[b])
      c = d + 1;
    else
      break;
  }
  if (r.length > 0 && a >= r.length)
    return a;
  if (c >= i.length)
    return t.length - c;
  if (a > 0)
    return a;
  if (c > 0)
    return t.length - c;
  if (n === 0 && a === 0 && c === 0)
    return t.length;
  if (e.length > 0) {
    const d = n / e.length;
    return Math.round(d * t.length);
  }
  return t.length;
}
var at = (e) => e.ids?.root ?? `number-input:${e.id}`, O = (e) => e.ids?.input ?? `number-input:${e.id}:input`, xe = (e) => e.ids?.incrementTrigger ?? `number-input:${e.id}:inc`, Pe = (e) => e.ids?.decrementTrigger ?? `number-input:${e.id}:dec`, it = (e) => e.ids?.scrubber ?? `number-input:${e.id}:scrubber`, Ve = (e) => `number-input:${e.id}:cursor`, st = (e) => e.ids?.label ?? `number-input:${e.id}:label`, C = (e) => e.getById(O(e)), lt = (e) => e.getById(xe(e)), ot = (e) => e.getById(Pe(e)), Te = (e) => e.getDoc().getElementById(Ve(e)), ut = (e, t) => {
  let n = null;
  return t === "increment" && (n = lt(e)), t === "decrement" && (n = ot(e)), n;
}, ct = (e, t) => {
  if (!ye())
    return ft(e, t), () => {
      Te(e)?.remove();
    };
}, dt = (e) => {
  const t = e.getDoc(), n = t.documentElement, r = t.body;
  return r.style.pointerEvents = "none", n.style.userSelect = "none", n.style.cursor = "ew-resize", () => {
    r.style.pointerEvents = "", n.style.userSelect = "", n.style.cursor = "", n.style.length || n.removeAttribute("style"), r.style.length || r.removeAttribute("style");
  };
}, mt = (e, t) => {
  const { point: n, isRtl: r, event: i } = t, a = e.getWin(), s = w(i.movementX, a.devicePixelRatio), c = w(i.movementY, a.devicePixelRatio);
  let u = s > 0 ? "increment" : s < 0 ? "decrement" : null;
  r && u === "increment" && (u = "decrement"), r && u === "decrement" && (u = "increment");
  const d = { x: n.x + s, y: n.y + c }, g = a.innerWidth, b = w(7.5, a.devicePixelRatio);
  return d.x = Ge(d.x + b, g) - b, { hint: u, point: d };
}, ft = (e, t) => {
  const n = e.getDoc(), r = n.createElement("div");
  r.className = "scrubber--cursor", r.id = Ve(e), Object.assign(r.style, {
    width: "15px",
    height: "15px",
    position: "fixed",
    pointerEvents: "none",
    left: "0px",
    top: "0px",
    zIndex: Ce,
    transform: t ? `translate3d(${t.x}px, ${t.y}px, 0px)` : void 0,
    willChange: "transform"
  }), r.innerHTML = `
      <svg width="46" height="15" style="left: -15.5px; position: absolute; top: 0; filter: drop-shadow(rgba(0, 0, 0, 0.4) 0px 1px 1.1px);">
        <g transform="translate(2 3)">
          <path fill-rule="evenodd" d="M 15 4.5L 15 2L 11.5 5.5L 15 9L 15 6.5L 31 6.5L 31 9L 34.5 5.5L 31 2L 31 4.5Z" style="stroke-width: 2px; stroke: white;"></path>
          <path fill-rule="evenodd" d="M 15 4.5L 15 2L 11.5 5.5L 15 9L 15 6.5L 31 6.5L 31 9L 34.5 5.5L 31 2L 31 4.5Z"></path>
        </g>
      </svg>`, n.body.appendChild(r);
};
function gt(e, t) {
  const { state: n, send: r, prop: i, scope: a, computed: s } = e, c = n.hasTag("focus"), u = s("isDisabled"), d = !!i("readOnly"), g = !!i("required"), b = n.matches("scrubbing"), N = s("isValueEmpty"), I = i("invalid") !== void 0 ? !!i("invalid") : s("isOutOfRange"), x = u || !s("canIncrement") || d, y = u || !s("canDecrement") || d, h = i("translations");
  return {
    focused: c,
    invalid: I,
    empty: N,
    value: s("formattedValue"),
    valueAsNumber: s("valueAsNumber"),
    setValue(l) {
      r({ type: "VALUE.SET", value: l });
    },
    clearValue() {
      r({ type: "VALUE.CLEAR" });
    },
    increment() {
      r({ type: "VALUE.INCREMENT" });
    },
    decrement() {
      r({ type: "VALUE.DECREMENT" });
    },
    setToMax() {
      r({ type: "VALUE.SET", value: i("max") });
    },
    setToMin() {
      r({ type: "VALUE.SET", value: i("min") });
    },
    focus() {
      C(a)?.focus();
    },
    getRootProps() {
      return t.element({
        id: at(a),
        ...P.root.attrs,
        dir: i("dir"),
        "data-disabled": m(u),
        "data-focus": m(c),
        "data-invalid": m(I),
        "data-scrubbing": m(b)
      });
    },
    getLabelProps() {
      return t.label({
        ...P.label.attrs,
        dir: i("dir"),
        "data-disabled": m(u),
        "data-focus": m(c),
        "data-invalid": m(I),
        "data-required": m(g),
        "data-scrubbing": m(b),
        id: st(a),
        htmlFor: O(a),
        onClick() {
          V(() => {
            le(C(a));
          });
        }
      });
    },
    getControlProps() {
      return t.element({
        ...P.control.attrs,
        dir: i("dir"),
        role: "group",
        "aria-disabled": u,
        "data-focus": m(c),
        "data-disabled": m(u),
        "data-invalid": m(I),
        "data-scrubbing": m(b),
        "aria-invalid": Y(I)
      });
    },
    getValueTextProps() {
      return t.element({
        ...P.valueText.attrs,
        dir: i("dir"),
        "data-disabled": m(u),
        "data-invalid": m(I),
        "data-focus": m(c),
        "data-scrubbing": m(b)
      });
    },
    getInputProps() {
      return t.input({
        ...P.input.attrs,
        dir: i("dir"),
        name: i("name"),
        form: i("form"),
        id: O(a),
        role: "spinbutton",
        defaultValue: s("formattedValue"),
        pattern: i("formatOptions") ? void 0 : i("pattern"),
        inputMode: i("inputMode"),
        "aria-invalid": Y(I),
        "data-invalid": m(I),
        disabled: u,
        "data-disabled": m(u),
        readOnly: d,
        required: i("required"),
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: "false",
        type: "text",
        "aria-roledescription": "numberfield",
        "aria-valuemin": i("min"),
        "aria-valuemax": i("max"),
        "aria-valuenow": Number.isNaN(s("valueAsNumber")) ? void 0 : s("valueAsNumber"),
        "aria-valuetext": s("valueText"),
        "data-scrubbing": m(b),
        onFocus() {
          r({ type: "INPUT.FOCUS" });
        },
        onBlur() {
          r({ type: "INPUT.BLUR" });
        },
        onInput(l) {
          const v = te(l.currentTarget, a);
          r({ type: "INPUT.CHANGE", target: l.currentTarget, hint: "set", selection: v });
        },
        onBeforeInput(l) {
          try {
            const { selectionStart: v, selectionEnd: T, value: f } = l.currentTarget, p = f.slice(0, v) + (l.data ?? "") + f.slice(T);
            s("parser").isValidPartialNumber(p) || l.preventDefault();
          } catch {
          }
        },
        onKeyDown(l) {
          if (l.defaultPrevented || d || Ie(l)) return;
          const v = Fe(l) * i("step"), f = {
            ArrowUp() {
              r({ type: "INPUT.ARROW_UP", step: v }), l.preventDefault();
            },
            ArrowDown() {
              r({ type: "INPUT.ARROW_DOWN", step: v }), l.preventDefault();
            },
            Home() {
              J(l) || (r({ type: "INPUT.HOME" }), l.preventDefault());
            },
            End() {
              J(l) || (r({ type: "INPUT.END" }), l.preventDefault());
            },
            Enter(p) {
              const o = te(p.currentTarget, a);
              r({ type: "INPUT.ENTER", selection: o });
            }
          }[l.key];
          f?.(l);
        }
      });
    },
    getDecrementTriggerProps() {
      return t.button({
        ...P.decrementTrigger.attrs,
        dir: i("dir"),
        id: Pe(a),
        disabled: y,
        "data-disabled": m(y),
        "aria-label": h.decrementLabel,
        type: "button",
        tabIndex: -1,
        "aria-controls": O(a),
        "data-scrubbing": m(b),
        onPointerDown(l) {
          y || W(l) && (r({ type: "TRIGGER.PRESS_DOWN", hint: "decrement", pointerType: l.pointerType }), l.pointerType === "mouse" && l.preventDefault(), l.pointerType === "touch" && l.currentTarget?.focus({ preventScroll: !0 }));
        },
        onPointerUp(l) {
          r({ type: "TRIGGER.PRESS_UP", hint: "decrement", pointerType: l.pointerType });
        },
        onPointerLeave() {
          y || r({ type: "TRIGGER.PRESS_UP", hint: "decrement" });
        }
      });
    },
    getIncrementTriggerProps() {
      return t.button({
        ...P.incrementTrigger.attrs,
        dir: i("dir"),
        id: xe(a),
        disabled: x,
        "data-disabled": m(x),
        "aria-label": h.incrementLabel,
        type: "button",
        tabIndex: -1,
        "aria-controls": O(a),
        "data-scrubbing": m(b),
        onPointerDown(l) {
          x || !W(l) || (r({ type: "TRIGGER.PRESS_DOWN", hint: "increment", pointerType: l.pointerType }), l.pointerType === "mouse" && l.preventDefault(), l.pointerType === "touch" && l.currentTarget?.focus({ preventScroll: !0 }));
        },
        onPointerUp(l) {
          r({ type: "TRIGGER.PRESS_UP", hint: "increment", pointerType: l.pointerType });
        },
        onPointerLeave(l) {
          r({ type: "TRIGGER.PRESS_UP", hint: "increment", pointerType: l.pointerType });
        }
      });
    },
    getScrubberProps() {
      return t.element({
        ...P.scrubber.attrs,
        dir: i("dir"),
        "data-disabled": m(u),
        id: it(a),
        role: "presentation",
        "data-scrubbing": m(b),
        onMouseDown(l) {
          if (u || !W(l)) return;
          const v = De(l), f = Le(l.currentTarget).devicePixelRatio;
          v.x = v.x - w(7.5, f), v.y = v.y - w(7.5, f), r({ type: "SCRUBBER.PRESS_DOWN", point: v }), l.preventDefault(), V(() => {
            le(C(a));
          });
        },
        style: {
          cursor: u ? void 0 : "ew-resize"
        }
      });
    }
  };
}
let q = /* @__PURE__ */ new Map(), ne = !1;
try {
  ne = new Intl.NumberFormat("de-DE", {
    signDisplay: "exceptZero"
  }).resolvedOptions().signDisplay === "exceptZero";
} catch {
}
let H = !1;
try {
  H = new Intl.NumberFormat("de-DE", {
    style: "unit",
    unit: "degree"
  }).resolvedOptions().style === "unit";
} catch {
}
const Se = {
  degree: {
    narrow: {
      default: "°",
      "ja-JP": " 度",
      "zh-TW": "度",
      "sl-SI": " °"
    }
  }
};
class pt {
  constructor(t, n = {}) {
    this.numberFormatter = bt(t, n), this.options = n;
  }
  /** Formats a number value as a string, according to the locale and options provided to the constructor. */
  format(t) {
    let n = "";
    if (!ne && this.options.signDisplay != null ? n = ht(this.numberFormatter, this.options.signDisplay, t) : n = this.numberFormatter.format(t), this.options.style === "unit" && !H) {
      let { unit: r, unitDisplay: i = "short", locale: a } = this.resolvedOptions();
      if (!r) return n;
      let s = Se[r]?.[i];
      n += s[a] || s.default;
    }
    return n;
  }
  /** Formats a number to an array of parts such as separators, digits, punctuation, and more. */
  formatToParts(t) {
    return this.numberFormatter.formatToParts(t);
  }
  /** Formats a number range as a string. */
  formatRange(t, n) {
    if (typeof this.numberFormatter.formatRange == "function") return this.numberFormatter.formatRange(t, n);
    if (n < t) throw new RangeError("End date must be >= start date");
    return `${this.format(t)} – ${this.format(n)}`;
  }
  /** Formats a number range as an array of parts. */
  formatRangeToParts(t, n) {
    if (typeof this.numberFormatter.formatRangeToParts == "function") return this.numberFormatter.formatRangeToParts(t, n);
    if (n < t) throw new RangeError("End date must be >= start date");
    let r = this.numberFormatter.formatToParts(t), i = this.numberFormatter.formatToParts(n);
    return [
      ...r.map((a) => ({
        ...a,
        source: "startRange"
      })),
      {
        type: "literal",
        value: " – ",
        source: "shared"
      },
      ...i.map((a) => ({
        ...a,
        source: "endRange"
      }))
    ];
  }
  /** Returns the resolved formatting options based on the values passed to the constructor. */
  resolvedOptions() {
    let t = this.numberFormatter.resolvedOptions();
    return !ne && this.options.signDisplay != null && (t = {
      ...t,
      signDisplay: this.options.signDisplay
    }), !H && this.options.style === "unit" && (t = {
      ...t,
      style: "unit",
      unit: this.options.unit,
      unitDisplay: this.options.unitDisplay
    }), t;
  }
}
function bt(e, t = {}) {
  let { numberingSystem: n } = t;
  if (n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`), t.style === "unit" && !H) {
    let { unit: a, unitDisplay: s = "short" } = t;
    if (!a) throw new Error('unit option must be provided with style: "unit"');
    if (!Se[a]?.[s]) throw new Error(`Unsupported unit ${a} with unitDisplay = ${s}`);
    t = {
      ...t,
      style: "decimal"
    };
  }
  let r = e + (t ? Object.entries(t).sort((a, s) => a[0] < s[0] ? -1 : 1).join() : "");
  if (q.has(r)) return q.get(r);
  let i = new Intl.NumberFormat(e, t);
  return q.set(r, i), i;
}
function ht(e, t, n) {
  if (t === "auto") return e.format(n);
  if (t === "never") return e.format(Math.abs(n));
  {
    let r = !1;
    if (t === "always" ? r = n > 0 || Object.is(n, 0) : t === "exceptZero" && (Object.is(n, -0) || Object.is(n, 0) ? n = Math.abs(n) : r = n > 0), r) {
      let i = e.format(-n), a = e.format(n), s = i.replace(a, "").replace(/\u200e|\u061C/, "");
      return [
        ...s
      ].length !== 1 && console.warn("@react-aria/i18n polyfill for NumberFormat signDisplay: Unsupported case"), i.replace(a, "!!!").replace(s, "+").replace("!!!", a);
    } else return e.format(n);
  }
}
const vt = new RegExp("^.*\\(.*\\).*$"), yt = [
  "latn",
  "arab",
  "hanidec",
  "deva",
  "beng",
  "fullwide"
];
class Re {
  constructor(t, n = {}) {
    this.locale = t, this.options = n;
  }
  /**
  * Parses the given string to a number. Returns NaN if a valid number could not be parsed.
  */
  parse(t) {
    return j(this.locale, this.options, t).parse(t);
  }
  /**
  * Returns whether the given string could potentially be a valid number. This should be used to
  * validate user input as the user types. If a `minValue` or `maxValue` is provided, the validity
  * of the minus/plus sign characters can be checked.
  */
  isValidPartialNumber(t, n, r) {
    return j(this.locale, this.options, t).isValidPartialNumber(t, n, r);
  }
  /**
  * Returns a numbering system for which the given string is valid in the current locale.
  * If no numbering system could be detected, the default numbering system for the current
  * locale is returned.
  */
  getNumberingSystem(t) {
    return j(this.locale, this.options, t).options.numberingSystem;
  }
}
const ue = /* @__PURE__ */ new Map();
function j(e, t, n) {
  let r = ce(e, t);
  if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
    for (let i of yt) if (i !== r.options.numberingSystem) {
      let a = ce(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
      if (a.isValidPartialNumber(n)) return a;
    }
  }
  return r;
}
function ce(e, t) {
  let n = e + (t ? Object.entries(t).sort((i, a) => i[0] < a[0] ? -1 : 1).join() : ""), r = ue.get(n);
  return r || (r = new It(e, t), ue.set(n, r)), r;
}
class It {
  constructor(t, n = {}) {
    this.locale = t, n.roundingIncrement !== 1 && n.roundingIncrement != null && (n.maximumFractionDigits == null && n.minimumFractionDigits == null ? (n.maximumFractionDigits = 0, n.minimumFractionDigits = 0) : n.maximumFractionDigits == null ? n.maximumFractionDigits = n.minimumFractionDigits : n.minimumFractionDigits == null && (n.minimumFractionDigits = n.maximumFractionDigits)), this.formatter = new Intl.NumberFormat(t, n), this.options = this.formatter.resolvedOptions(), this.symbols = Et(t, this.formatter, this.options, n), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
  }
  parse(t) {
    let n = this.formatter.resolvedOptions().useGrouping, r = this.sanitize(t);
    if (!n && this.symbols.group && r.includes(this.symbols.group)) return NaN;
    if (this.symbols.group && (r = r.replaceAll(this.symbols.group, "")), this.symbols.decimal && (r = r.replace(this.symbols.decimal, ".")), this.symbols.minusSign && (r = r.replace(this.symbols.minusSign, "-")), r = r.replace(this.symbols.numeral, this.symbols.index), this.options.style === "percent") {
      let a = r.indexOf("-");
      r = r.replace("-", ""), r = r.replace("+", "");
      let s = r.indexOf(".");
      s === -1 && (s = r.length), r = r.replace(".", ""), s - 2 === 0 ? r = `0.${r}` : s - 2 === -1 ? r = `0.0${r}` : s - 2 === -2 ? r = "0.00" : r = `${r.slice(0, s - 2)}.${r.slice(s - 2)}`, a > -1 && (r = `-${r}`);
    }
    let i = r ? +r : NaN;
    if (isNaN(i)) return NaN;
    if (this.options.style === "percent") {
      let a = {
        ...this.options,
        style: "decimal",
        minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
        maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
      };
      return new Re(this.locale, a).parse(new pt(this.locale, a).format(i));
    }
    return this.options.currencySign === "accounting" && vt.test(t) && (i = -1 * i), i;
  }
  sanitize(t) {
    let n = this.formatter.resolvedOptions().useGrouping;
    return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((r) => r.unit === t) ? this.symbols.noNumeralUnits.find((r) => r.unit === t).value.toString() : (t = t.replace(this.symbols.literals, ""), this.symbols.minusSign && (t = t.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (t = S(t, ",", this.symbols.decimal), t = S(t, "،", this.symbols.decimal)), this.symbols.group && n && (t = S(t, ".", this.symbols.group))), this.symbols.group === "’" && t.includes("'") && n && (t = S(t, "'", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && n && (t = S(t, " ", this.symbols.group), t = S(t, /\u00A0/g, this.symbols.group)), t);
  }
  isValidPartialNumber(t, n = -1 / 0, r = 1 / 0) {
    let i = this.formatter.resolvedOptions().useGrouping;
    return t = this.sanitize(t), this.symbols.minusSign && t.startsWith(this.symbols.minusSign) && n < 0 ? t = t.slice(this.symbols.minusSign.length) : this.symbols.plusSign && t.startsWith(this.symbols.plusSign) && r > 0 && (t = t.slice(this.symbols.plusSign.length)), this.symbols.decimal && t.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && i && (t = S(t, this.symbols.group, "")), t = t.replace(this.symbols.numeral, ""), this.symbols.decimal && (t = t.replace(this.symbols.decimal, "")), t.length === 0);
  }
}
const de = /* @__PURE__ */ new Set([
  "decimal",
  "fraction",
  "integer",
  "minusSign",
  "plusSign",
  "group"
]), me = [
  0,
  4,
  2,
  1,
  11,
  20,
  3,
  7,
  100,
  21,
  0.1,
  1.1
];
function Et(e, t, n, r) {
  let i = new Intl.NumberFormat(e, {
    ...n,
    // Resets so we get the full range of symbols
    minimumSignificantDigits: 1,
    maximumSignificantDigits: 21,
    roundingIncrement: 1,
    roundingPriority: "auto",
    roundingMode: "halfExpand",
    useGrouping: !0
  }), a = i.formatToParts(-10000.111), s = i.formatToParts(10000.111), c = me.map((o) => i.formatToParts(o)), u = c.map((o, E) => {
    let ae = o.find((M) => M.type === "unit");
    return ae && !o.some((M) => M.type === "integer" || M.type === "fraction") ? {
      unit: ae.value,
      value: me[E]
    } : null;
  }).filter((o) => !!o), d = a.find((o) => o.type === "minusSign")?.value ?? "-", g = s.find((o) => o.type === "plusSign")?.value;
  !g && (r?.signDisplay === "exceptZero" || r?.signDisplay === "always") && (g = "+");
  let N = new Intl.NumberFormat(e, {
    ...n,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).formatToParts(1e-3).find((o) => o.type === "decimal")?.value, I = a.find((o) => o.type === "group")?.value, x = a.filter((o) => !de.has(o.type)).map((o) => fe(o.value)), y = c.flatMap((o) => o.filter((E) => !de.has(E.type)).map((E) => fe(E.value))), h = [
    .../* @__PURE__ */ new Set([
      ...x,
      ...y
    ])
  ].sort((o, E) => E.length - o.length), l = h.length === 0 ? new RegExp("\\p{White_Space}|\\p{Cf}", "gu") : new RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), v = [
    ...new Intl.NumberFormat(n.locale, {
      useGrouping: !1
    }).format(9876543210)
  ].reverse(), T = new Map(v.map((o, E) => [
    o,
    E
  ])), f = new RegExp(`[${v.join("")}]`, "g");
  return {
    minusSign: d,
    plusSign: g,
    decimal: N,
    group: I,
    literals: l,
    numeral: f,
    numerals: v,
    index: (o) => String(T.get(o)),
    noNumeralUnits: u
  };
}
function S(e, t, n) {
  return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function fe(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var Nt = (e, t = {}) => new Intl.NumberFormat(e, t), xt = (e, t = {}) => new Re(e, t), K = (e, t) => {
  const { prop: n, computed: r } = t;
  return n("formatOptions") ? e === "" ? Number.NaN : r("parser").parse(e) : parseFloat(e);
}, R = (e, t) => {
  const { prop: n, computed: r } = t;
  return Number.isNaN(e) ? "" : n("formatOptions") ? r("formatter").format(e) : e.toString();
}, Pt = (e, t) => {
  let n = e !== void 0 && !Number.isNaN(e) ? e : 1;
  return t?.style === "percent" && (e === void 0 || Number.isNaN(e)) && (n = 0.01), n;
}, { choose: Vt, guards: Tt, createMachine: St } = Ee(), { not: Z, and: ge } = Tt, Rt = St({
  props({ props: e }) {
    const t = Pt(e.step, e.formatOptions);
    return {
      dir: "ltr",
      locale: "en-US",
      focusInputOnChange: !0,
      clampValueOnBlur: !e.allowOverflow,
      allowOverflow: !1,
      inputMode: "decimal",
      pattern: "-?[0-9]*(.[0-9]+)?",
      defaultValue: "",
      step: t,
      min: Number.MIN_SAFE_INTEGER,
      max: Number.MAX_SAFE_INTEGER,
      spinOnPress: !0,
      ...e,
      translations: {
        incrementLabel: "increment value",
        decrementLabel: "decrease value",
        ...e.translations
      }
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: e, bindable: t, getComputed: n }) {
    return {
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        onChange(r) {
          const i = n(), a = K(r, { computed: i, prop: e });
          e("onValueChange")?.({ value: r, valueAsNumber: a });
        }
      })),
      hint: t(() => ({ defaultValue: null })),
      scrubberCursorPoint: t(() => ({
        defaultValue: null,
        hash(r) {
          return r ? `x:${r.x}, y:${r.y}` : "";
        }
      })),
      fieldsetDisabled: t(() => ({ defaultValue: !1 }))
    };
  },
  computed: {
    isRtl: ({ prop: e }) => e("dir") === "rtl",
    valueAsNumber: ({ context: e, computed: t, prop: n }) => K(e.get("value"), { computed: t, prop: n }),
    formattedValue: ({ computed: e, prop: t }) => R(e("valueAsNumber"), { computed: e, prop: t }),
    isAtMin: ({ computed: e, prop: t }) => Ze(e("valueAsNumber"), t("min")),
    isAtMax: ({ computed: e, prop: t }) => Ke(e("valueAsNumber"), t("max")),
    isOutOfRange: ({ computed: e, prop: t }) => !je(e("valueAsNumber"), t("min"), t("max")),
    isValueEmpty: ({ context: e }) => e.get("value") === "",
    isDisabled: ({ prop: e, context: t }) => !!e("disabled") || t.get("fieldsetDisabled"),
    canIncrement: ({ prop: e, computed: t }) => e("allowOverflow") || !t("isAtMax"),
    canDecrement: ({ prop: e, computed: t }) => e("allowOverflow") || !t("isAtMin"),
    valueText: ({ prop: e, context: t }) => e("translations").valueText?.(t.get("value")),
    formatter: se(
      ({ prop: e }) => [e("locale"), e("formatOptions")],
      ([e, t]) => Nt(e, t)
    ),
    parser: se(
      ({ prop: e }) => [e("locale"), e("formatOptions")],
      ([e, t]) => xt(e, t)
    )
  },
  watch({ track: e, action: t, context: n, computed: r, prop: i }) {
    e([() => n.get("value"), () => i("locale"), () => JSON.stringify(i("formatOptions"))], () => {
      t(["syncInputElement"]);
    }), e([() => r("isOutOfRange")], () => {
      t(["invokeOnInvalid"]);
    }), e([() => n.hash("scrubberCursorPoint")], () => {
      t(["setVirtualCursorPosition"]);
    });
  },
  effects: ["trackFormControl"],
  on: {
    "VALUE.SET": {
      actions: ["setRawValue"]
    },
    "VALUE.CLEAR": {
      actions: ["clearValue"]
    },
    "VALUE.INCREMENT": {
      actions: ["increment"]
    },
    "VALUE.DECREMENT": {
      actions: ["decrement"]
    }
  },
  states: {
    idle: {
      on: {
        "TRIGGER.PRESS_DOWN": [
          { guard: "isTouchPointer", target: "before:spin", actions: ["setHint"] },
          {
            target: "before:spin",
            actions: ["focusInput", "invokeOnFocus", "setHint"]
          }
        ],
        "SCRUBBER.PRESS_DOWN": {
          target: "scrubbing",
          actions: ["focusInput", "invokeOnFocus", "setHint", "setCursorPoint"]
        },
        "INPUT.FOCUS": {
          target: "focused",
          actions: ["focusInput", "invokeOnFocus"]
        }
      }
    },
    focused: {
      tags: ["focus"],
      effects: ["attachWheelListener"],
      on: {
        "TRIGGER.PRESS_DOWN": [
          { guard: "isTouchPointer", target: "before:spin", actions: ["setHint"] },
          { target: "before:spin", actions: ["focusInput", "setHint"] }
        ],
        "SCRUBBER.PRESS_DOWN": {
          target: "scrubbing",
          actions: ["focusInput", "setHint", "setCursorPoint"]
        },
        "INPUT.ARROW_UP": {
          actions: ["increment"]
        },
        "INPUT.ARROW_DOWN": {
          actions: ["decrement"]
        },
        "INPUT.HOME": {
          actions: ["decrementToMin"]
        },
        "INPUT.END": {
          actions: ["incrementToMax"]
        },
        "INPUT.CHANGE": {
          actions: ["setValue", "setHint"]
        },
        "INPUT.BLUR": [
          {
            guard: ge("clampValueOnBlur", Z("isValueEmpty"), Z("isInRange")),
            target: "idle",
            actions: ["setClampedValue", "clearHint", "invokeOnBlur", "invokeOnValueCommit"]
          },
          {
            guard: Z("isInRange"),
            target: "idle",
            actions: ["setFormattedValue", "clearHint", "invokeOnBlur", "invokeOnInvalid", "invokeOnValueCommit"]
          },
          {
            target: "idle",
            actions: ["setFormattedValue", "clearHint", "invokeOnBlur", "invokeOnValueCommit"]
          }
        ],
        "INPUT.ENTER": {
          actions: ["setFormattedValue", "clearHint", "invokeOnBlur", "invokeOnValueCommit"]
        }
      }
    },
    "before:spin": {
      tags: ["focus"],
      effects: ["trackButtonDisabled", "waitForChangeDelay"],
      entry: Vt([
        { guard: "isIncrementHint", actions: ["increment"] },
        { guard: "isDecrementHint", actions: ["decrement"] }
      ]),
      on: {
        CHANGE_DELAY: {
          target: "spinning",
          guard: ge("isInRange", "spinOnPress")
        },
        "TRIGGER.PRESS_UP": [
          { guard: "isTouchPointer", target: "focused", actions: ["clearHint"] },
          { target: "focused", actions: ["focusInput", "clearHint"] }
        ]
      }
    },
    spinning: {
      tags: ["focus"],
      effects: ["trackButtonDisabled", "spinValue"],
      on: {
        SPIN: [
          {
            guard: "isIncrementHint",
            actions: ["increment"]
          },
          {
            guard: "isDecrementHint",
            actions: ["decrement"]
          }
        ],
        "TRIGGER.PRESS_UP": {
          target: "focused",
          actions: ["focusInput", "clearHint"]
        }
      }
    },
    scrubbing: {
      tags: ["focus"],
      effects: ["activatePointerLock", "trackMousemove", "setupVirtualCursor", "preventTextSelection"],
      on: {
        "SCRUBBER.POINTER_UP": {
          target: "focused",
          actions: ["focusInput", "clearCursorPoint"]
        },
        "SCRUBBER.POINTER_MOVE": [
          {
            guard: "isIncrementHint",
            actions: ["increment", "setCursorPoint"]
          },
          {
            guard: "isDecrementHint",
            actions: ["decrement", "setCursorPoint"]
          }
        ]
      }
    }
  },
  implementations: {
    guards: {
      clampValueOnBlur: ({ prop: e }) => e("clampValueOnBlur"),
      spinOnPress: ({ prop: e }) => !!e("spinOnPress"),
      isInRange: ({ computed: e }) => !e("isOutOfRange"),
      isValueEmpty: ({ computed: e }) => e("isValueEmpty"),
      isDecrementHint: ({ context: e, event: t }) => (t.hint ?? e.get("hint")) === "decrement",
      isIncrementHint: ({ context: e, event: t }) => (t.hint ?? e.get("hint")) === "increment",
      isTouchPointer: ({ event: e }) => e.pointerType === "touch"
    },
    effects: {
      waitForChangeDelay({ send: e }) {
        const t = setTimeout(() => {
          e({ type: "CHANGE_DELAY" });
        }, 300);
        return () => clearTimeout(t);
      },
      spinValue({ send: e }) {
        const t = setInterval(() => {
          e({ type: "SPIN" });
        }, 50);
        return () => clearInterval(t);
      },
      trackFormControl({ context: e, scope: t }) {
        const n = C(t);
        return Xe(n, {
          onFieldsetDisabledChange(r) {
            e.set("fieldsetDisabled", r);
          },
          onFormReset() {
            e.set("value", e.initial("value"));
          }
        });
      },
      setupVirtualCursor({ context: e, scope: t }) {
        const n = e.get("scrubberCursorPoint");
        return ct(t, n);
      },
      preventTextSelection({ scope: e }) {
        return dt(e);
      },
      trackButtonDisabled({ context: e, scope: t, send: n }) {
        const r = e.get("hint"), i = ut(t, r);
        return Je(i, {
          attributes: ["disabled"],
          callback() {
            n({ type: "TRIGGER.PRESS_UP", src: "attr" });
          }
        });
      },
      attachWheelListener({ scope: e, send: t, prop: n }) {
        const r = C(e);
        if (!r || !e.isActiveElement(r) || !n("allowMouseWheel")) return;
        function i(a) {
          a.preventDefault();
          const s = Math.sign(a.deltaY) * -1;
          s === 1 ? t({ type: "VALUE.INCREMENT" }) : s === -1 && t({ type: "VALUE.DECREMENT" });
        }
        return $(r, "wheel", i, { passive: !1 });
      },
      activatePointerLock({ scope: e }) {
        if (!ye())
          return tt(e.getDoc());
      },
      trackMousemove({ scope: e, send: t, context: n, computed: r }) {
        const i = e.getDoc();
        function a(c) {
          const u = n.get("scrubberCursorPoint"), d = r("isRtl"), g = mt(e, { point: u, isRtl: d, event: c });
          g.hint && t({
            type: "SCRUBBER.POINTER_MOVE",
            hint: g.hint,
            point: g.point
          });
        }
        function s() {
          t({ type: "SCRUBBER.POINTER_UP" });
        }
        return Oe($(i, "mousemove", a, !1), $(i, "mouseup", s, !1));
      }
    },
    actions: {
      focusInput({ scope: e, prop: t }) {
        if (!t("focusInputOnChange")) return;
        const n = C(e);
        e.isActiveElement(n) || V(() => n?.focus({ preventScroll: !0 }));
      },
      increment({ context: e, event: t, prop: n, computed: r }) {
        let i = qe(r("valueAsNumber"), t.step ?? n("step"));
        n("allowOverflow") || (i = k(i, n("min"), n("max"))), e.set("value", R(i, { computed: r, prop: n }));
      },
      decrement({ context: e, event: t, prop: n, computed: r }) {
        let i = We(r("valueAsNumber"), t.step ?? n("step"));
        n("allowOverflow") || (i = k(i, n("min"), n("max"))), e.set("value", R(i, { computed: r, prop: n }));
      },
      setClampedValue({ context: e, prop: t, computed: n }) {
        const r = k(n("valueAsNumber"), t("min"), t("max"));
        e.set("value", R(r, { computed: n, prop: t }));
      },
      setRawValue({ context: e, event: t, prop: n, computed: r }) {
        let i = K(t.value, { computed: r, prop: n });
        n("allowOverflow") || (i = k(i, n("min"), n("max"))), e.set("value", R(i, { computed: r, prop: n }));
      },
      setValue({ context: e, event: t }) {
        const n = t.target?.value ?? t.value;
        e.set("value", n);
      },
      clearValue({ context: e }) {
        e.set("value", "");
      },
      incrementToMax({ context: e, prop: t, computed: n }) {
        const r = R(t("max"), { computed: n, prop: t });
        e.set("value", r);
      },
      decrementToMin({ context: e, prop: t, computed: n }) {
        const r = R(t("min"), { computed: n, prop: t });
        e.set("value", r);
      },
      setHint({ context: e, event: t }) {
        e.set("hint", t.hint);
      },
      clearHint({ context: e }) {
        e.set("hint", null);
      },
      invokeOnFocus({ computed: e, prop: t }) {
        t("onFocusChange")?.({
          focused: !0,
          value: e("formattedValue"),
          valueAsNumber: e("valueAsNumber")
        });
      },
      invokeOnBlur({ computed: e, prop: t }) {
        t("onFocusChange")?.({
          focused: !1,
          value: e("formattedValue"),
          valueAsNumber: e("valueAsNumber")
        });
      },
      invokeOnInvalid({ computed: e, prop: t, event: n }) {
        if (n.type === "INPUT.CHANGE") return;
        const r = e("valueAsNumber") > t("max") ? "rangeOverflow" : "rangeUnderflow";
        t("onValueInvalid")?.({
          reason: r,
          value: e("formattedValue"),
          valueAsNumber: e("valueAsNumber")
        });
      },
      invokeOnValueCommit({ computed: e, prop: t }) {
        t("onValueCommit")?.({
          value: e("formattedValue"),
          valueAsNumber: e("valueAsNumber")
        });
      },
      syncInputElement({ context: e, event: t, computed: n, scope: r }) {
        const i = t.type.endsWith("CHANGE") ? e.get("value") : n("formattedValue"), a = C(r), s = t.selection ?? te(a, r);
        V(() => {
          ze(a, i), rt(a, s, r);
        });
      },
      setFormattedValue({ context: e, computed: t, action: n }) {
        e.set("value", t("formattedValue")), n(["syncInputElement"]);
      },
      setCursorPoint({ context: e, event: t }) {
        e.set("scrubberCursorPoint", t.point);
      },
      clearCursorPoint({ context: e }) {
        e.set("scrubberCursorPoint", null);
      },
      setVirtualCursorPosition({ context: e, scope: t }) {
        const n = Te(t), r = e.get("scrubberCursorPoint");
        !n || !r || (n.style.transform = `translate3d(${r.x}px, ${r.y}px, 0px)`);
      }
    }
  }
}), At = ve("pinInput").parts("root", "label", "input", "control"), _ = At.build(), U = (e) => e.ids?.root ?? `pin-input:${e.id}`, Ct = (e, t) => e.ids?.input?.(t) ?? `pin-input:${e.id}:${t}`, re = (e) => e.ids?.hiddenInput ?? `pin-input:${e.id}:hidden`, Dt = (e) => e.ids?.label ?? `pin-input:${e.id}:label`, Lt = (e) => e.ids?.control ?? `pin-input:${e.id}:control`, Ft = (e) => e.getById(U(e)), G = (e) => {
  const n = `input[data-ownedby=${CSS.escape(U(e))}]`;
  return Qe(Ft(e), n);
}, L = (e, t) => G(e)[t], Ot = (e) => G(e)[0], z = (e) => e.getById(re(e)), X = (e, t) => {
  e.value = t, e.setAttribute("value", t);
}, $t = {
  numeric: /^[0-9]+$/,
  alphabetic: /^[A-Za-z]+$/,
  alphanumeric: /^[a-zA-Z0-9]+$/i
};
function wt(e, t) {
  return e ? !!$t[e]?.test(t) : !0;
}
function pe(e, t, n) {
  return n ? new RegExp(n, "g").test(e) : wt(t, e);
}
function Ut(e, t) {
  const { send: n, context: r, computed: i, prop: a, scope: s } = e, c = i("isValueComplete"), u = !!a("disabled"), d = !!a("readOnly"), g = !!a("invalid"), b = !!a("required"), N = a("translations"), I = r.get("focusedIndex");
  function x() {
    Ot(s)?.focus();
  }
  return {
    focus: x,
    count: r.get("count"),
    items: Array.from({ length: r.get("count") }).map((y, h) => h),
    value: r.get("value"),
    valueAsString: i("valueAsString"),
    complete: c,
    setValue(y) {
      Array.isArray(y) || ke("[pin-input/setValue] value must be an array"), n({ type: "VALUE.SET", value: y });
    },
    clearValue() {
      n({ type: "VALUE.CLEAR" });
    },
    setValueAtIndex(y, h) {
      n({ type: "VALUE.SET", value: h, index: y });
    },
    getRootProps() {
      return t.element({
        dir: a("dir"),
        ..._.root.attrs,
        id: U(s),
        "data-invalid": m(g),
        "data-disabled": m(u),
        "data-complete": m(c),
        "data-readonly": m(d)
      });
    },
    getLabelProps() {
      return t.label({
        ..._.label.attrs,
        dir: a("dir"),
        htmlFor: re(s),
        id: Dt(s),
        "data-invalid": m(g),
        "data-disabled": m(u),
        "data-complete": m(c),
        "data-required": m(b),
        "data-readonly": m(d),
        onClick(y) {
          y.preventDefault(), x();
        }
      });
    },
    getHiddenInputProps() {
      return t.input({
        "aria-hidden": !0,
        type: "text",
        tabIndex: -1,
        id: re(s),
        readOnly: d,
        disabled: u,
        required: b,
        name: a("name"),
        form: a("form"),
        style: et,
        maxLength: i("valueLength"),
        defaultValue: i("valueAsString")
      });
    },
    getControlProps() {
      return t.element({
        ..._.control.attrs,
        dir: a("dir"),
        id: Lt(s)
      });
    },
    getInputProps(y) {
      const { index: h } = y, l = a("type") === "numeric" ? "tel" : "text", v = i("valueLength"), T = I !== -1 ? I : Math.min(i("filledValueLength"), v - 1);
      return t.input({
        ..._.input.attrs,
        dir: a("dir"),
        disabled: u,
        tabIndex: h === T ? 0 : -1,
        "data-disabled": m(u),
        "data-complete": m(c),
        "data-filled": m(i("_value")[h] !== ""),
        id: Ct(s, h.toString()),
        "data-index": h,
        "data-ownedby": U(s),
        "aria-label": N?.inputLabel?.(h, i("valueLength")),
        inputMode: a("otp") || a("type") === "numeric" ? "numeric" : "text",
        "aria-invalid": Y(g),
        "data-invalid": m(g),
        enterKeyHint: h === v - 1 ? "done" : "next",
        type: a("mask") ? "password" : l,
        defaultValue: i("_value")[h] || "",
        readOnly: d,
        autoCapitalize: "none",
        autoComplete: a("otp") ? "one-time-code" : "off",
        placeholder: I === h ? "" : a("placeholder"),
        onPaste(f) {
          let p = f.clipboardData?.getData("text/plain");
          if (!p) return;
          const o = a("sanitizeValue");
          if (o && (p = o(p)), !pe(p, a("type"), a("pattern"))) {
            n({ type: "VALUE.INVALID", value: p }), f.preventDefault();
            return;
          }
          f.preventDefault(), n({ type: "INPUT.PASTE", value: p });
        },
        onBeforeInput(f) {
          try {
            const p = Me(f);
            pe(p, a("type"), a("pattern")) || (n({ type: "VALUE.INVALID", value: p }), f.preventDefault()), p.length > 1 && f.currentTarget.setSelectionRange(0, 1, "forward");
          } catch {
          }
        },
        onChange(f) {
          const p = Ue(f), { value: o } = f.currentTarget;
          if (p.inputType === "insertFromPaste") {
            f.currentTarget.value = o[0] || "";
            return;
          }
          if (o.length > 2) {
            n({ type: "INPUT.PASTE", value: o }), f.currentTarget.value = o[0], f.preventDefault();
            return;
          }
          if (p.inputType === "deleteContentBackward") {
            n({ type: "INPUT.BACKSPACE" });
            return;
          }
          if (p.inputType === "deleteByCut") {
            n({ type: "INPUT.DELETE" });
            return;
          }
          o !== i("focusedValue") && n({ type: "INPUT.CHANGE", value: o, index: h });
        },
        onKeyDown(f) {
          if (f.defaultPrevented || Ie(f) || J(f)) return;
          if (f.key.length === 1 && i("focusedValue") === f.key) {
            f.preventDefault(), n({ type: "INPUT.ADVANCE" });
            return;
          }
          const o = {
            Backspace() {
              n({ type: "INPUT.BACKSPACE" });
            },
            Delete() {
              n({ type: "INPUT.DELETE" });
            },
            ArrowLeft() {
              n({ type: "INPUT.ARROW_LEFT" });
            },
            ArrowRight() {
              n({ type: "INPUT.ARROW_RIGHT" });
            },
            Enter() {
              n({ type: "INPUT.ENTER" });
            },
            Home() {
              n({ type: "INPUT.HOME" });
            },
            End() {
              n({ type: "INPUT.END" });
            }
          }[we(f, {
            dir: a("dir"),
            orientation: "horizontal"
          })];
          o && (o(f), f.preventDefault());
        },
        onFocus() {
          n({ type: "INPUT.FOCUS", index: h });
        },
        onBlur(f) {
          const p = f.relatedTarget;
          $e(p) && p.dataset.ownedby === U(s) || n({ type: "INPUT.BLUR", index: h });
        }
      });
    }
  };
}
var { choose: Mt, createMachine: kt } = Ee(), _t = kt({
  props({ props: e }) {
    return {
      placeholder: "○",
      otp: !1,
      type: "numeric",
      defaultValue: e.count ? D([], e.count) : [],
      ...e,
      translations: {
        inputLabel: (t, n) => `pin code ${t + 1} of ${n}`,
        ...e.translations
      }
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: e, bindable: t }) {
    return {
      value: t(() => ({
        value: e("value") ? D(e("value"), e("count")) : void 0,
        defaultValue: D(e("defaultValue") ?? [], e("count")),
        isEqual: _e,
        onChange(n) {
          e("onValueChange")?.({ value: n, valueAsString: n.join("") });
        }
      })),
      focusedIndex: t(() => ({
        sync: !0,
        defaultValue: -1
      })),
      // TODO: Move this to `props` in next major version
      count: t(() => ({
        defaultValue: e("count")
      }))
    };
  },
  computed: {
    _value: ({ context: e }) => D(e.get("value"), e.get("count")),
    valueLength: ({ computed: e }) => e("_value").length,
    filledValueLength: ({ computed: e }) => e("_value").filter((t) => t?.trim() !== "").length,
    isValueComplete: ({ computed: e }) => e("valueLength") === e("filledValueLength"),
    valueAsString: ({ computed: e }) => e("_value").join(""),
    focusedValue: ({ computed: e, context: t }) => e("_value")[t.get("focusedIndex")] || ""
  },
  entry: Mt([
    {
      guard: "autoFocus",
      actions: ["setInputCount", "setFocusIndexToFirst"]
    },
    { actions: ["setInputCount"] }
  ]),
  watch({ action: e, track: t, context: n, computed: r }) {
    t([() => n.get("focusedIndex")], () => {
      e(["focusInput", "selectInputIfNeeded"]);
    }), t([() => n.get("value").join(",")], () => {
      e(["syncInputElements", "dispatchInputEvent"]);
    }), t([() => r("isValueComplete")], () => {
      e(["invokeOnComplete", "blurFocusedInputIfNeeded", "autoSubmitIfNeeded"]);
    });
  },
  on: {
    "VALUE.SET": [
      {
        guard: "hasIndex",
        actions: ["setValueAtIndex"]
      },
      { actions: ["setValue"] }
    ],
    "VALUE.CLEAR": {
      actions: ["clearValue", "setFocusIndexToFirst"]
    }
  },
  states: {
    idle: {
      on: {
        "INPUT.FOCUS": {
          target: "focused",
          actions: ["setFocusedIndex"]
        }
      }
    },
    focused: {
      on: {
        "INPUT.CHANGE": {
          actions: ["setFocusedValue", "syncInputValue", "advanceFocusedIndex"]
        },
        "INPUT.ADVANCE": {
          actions: ["advanceFocusedIndex"]
        },
        "INPUT.PASTE": {
          actions: ["setPastedValue", "setLastValueFocusIndex"]
        },
        "INPUT.FOCUS": {
          actions: ["setFocusedIndex", "focusInput"]
        },
        "INPUT.BLUR": {
          target: "idle",
          actions: ["clearFocusedIndex"]
        },
        "INPUT.DELETE": {
          guard: "hasValue",
          actions: ["clearFocusedValue"]
        },
        "INPUT.ARROW_LEFT": {
          actions: ["setPrevFocusedIndex"]
        },
        "INPUT.ARROW_RIGHT": {
          actions: ["setNextFocusedIndex"]
        },
        "INPUT.HOME": {
          actions: ["setFocusIndexToFirst"]
        },
        "INPUT.END": {
          actions: ["setFocusIndexToLast"]
        },
        "INPUT.BACKSPACE": [
          {
            guard: "hasValue",
            actions: ["clearFocusedValue", "setPrevFocusedIndex"]
          },
          {
            actions: ["setPrevFocusedIndex", "clearFocusedValue"]
          }
        ],
        "INPUT.ENTER": {
          guard: "isValueComplete",
          actions: ["requestFormSubmit"]
        },
        "VALUE.INVALID": {
          actions: ["invokeOnInvalid"]
        }
      }
    }
  },
  implementations: {
    guards: {
      autoFocus: ({ prop: e }) => !!e("autoFocus"),
      hasValue: ({ context: e, computed: t }) => t("_value")[e.get("focusedIndex")] !== "",
      isValueComplete: ({ computed: e }) => e("isValueComplete"),
      hasIndex: ({ event: e }) => e.index !== void 0
    },
    actions: {
      dispatchInputEvent({ computed: e, scope: t }) {
        const n = z(t);
        Ye(n, { value: e("valueAsString") });
      },
      setInputCount({ scope: e, context: t, prop: n }) {
        if (n("count")) return;
        const r = G(e);
        t.set("count", r.length);
      },
      focusInput({ context: e, scope: t }) {
        const n = e.get("focusedIndex");
        n !== -1 && queueMicrotask(() => {
          L(t, n)?.focus({ preventScroll: !0 });
        });
      },
      selectInputIfNeeded({ context: e, prop: t, scope: n }) {
        const r = e.get("focusedIndex");
        !t("selectOnFocus") || r === -1 || V(() => {
          L(n, r)?.select();
        });
      },
      invokeOnComplete({ computed: e, prop: t }) {
        e("isValueComplete") && t("onValueComplete")?.({
          value: e("_value"),
          valueAsString: e("valueAsString")
        });
      },
      invokeOnInvalid({ context: e, event: t, prop: n }) {
        n("onValueInvalid")?.({
          value: t.value,
          index: e.get("focusedIndex")
        });
      },
      clearFocusedIndex({ context: e }) {
        e.set("focusedIndex", -1);
      },
      setFocusedIndex({ context: e, event: t, computed: n }) {
        const r = Math.min(n("filledValueLength"), n("valueLength") - 1);
        e.set("focusedIndex", Math.min(t.index, r));
      },
      setValue({ context: e, event: t }) {
        const n = D(t.value, e.get("count"));
        e.set("value", n);
      },
      setFocusedValue({ context: e, event: t, computed: n, flush: r }) {
        const i = n("focusedValue"), a = e.get("focusedIndex"), s = be(i, t.value);
        r(() => {
          e.set("value", ie(n("_value"), a, s));
        });
      },
      revertInputValue({ context: e, computed: t, scope: n }) {
        const r = L(n, e.get("focusedIndex"));
        X(r, t("focusedValue"));
      },
      syncInputValue({ context: e, event: t, scope: n }) {
        const r = e.get("value"), i = L(n, t.index);
        X(i, r[t.index]);
      },
      syncInputElements({ context: e, scope: t }) {
        const n = G(t), r = e.get("value");
        n.forEach((i, a) => {
          X(i, r[a]);
        });
      },
      setPastedValue({ context: e, event: t, computed: n, flush: r }) {
        V(() => {
          const i = n("valueAsString"), a = e.get("focusedIndex"), s = n("valueLength"), c = n("filledValueLength"), u = Math.min(a, c), d = u > 0 ? i.substring(0, a) : "", g = t.value.substring(0, s - u), b = D(`${d}${g}`.split(""), s);
          r(() => {
            e.set("value", b);
          });
        });
      },
      setValueAtIndex({ context: e, event: t, computed: n }) {
        const r = be(n("focusedValue"), t.value);
        e.set("value", ie(n("_value"), t.index, r));
      },
      clearValue({ context: e }) {
        const t = Array.from({ length: e.get("count") }).fill("");
        queueMicrotask(() => {
          e.set("value", t);
        });
      },
      clearFocusedValue({ context: e, computed: t }) {
        const n = e.get("focusedIndex");
        if (n === -1) return;
        const r = [...t("_value")];
        r.splice(n, 1), r.push(""), e.set("value", r);
      },
      setFocusIndexToFirst({ context: e }) {
        e.set("focusedIndex", 0);
      },
      setFocusIndexToLast({ context: e, computed: t }) {
        e.set("focusedIndex", Math.max(t("filledValueLength") - 1, 0));
      },
      advanceFocusedIndex({ context: e, computed: t }) {
        e.set("focusedIndex", Math.min(e.get("focusedIndex") + 1, t("valueLength") - 1));
      },
      setNextFocusedIndex({ context: e, computed: t }) {
        const n = e.get("focusedIndex") + 1, r = Math.min(t("filledValueLength"), t("valueLength") - 1);
        e.set("focusedIndex", Math.min(n, r));
      },
      setPrevFocusedIndex({ context: e }) {
        e.set("focusedIndex", Math.max(e.get("focusedIndex") - 1, 0));
      },
      setLastValueFocusIndex({ context: e, computed: t }) {
        V(() => {
          e.set("focusedIndex", Math.min(t("filledValueLength"), t("valueLength") - 1));
        });
      },
      blurFocusedInputIfNeeded({ context: e, computed: t, prop: n, scope: r }) {
        !n("blurOnComplete") || !t("isValueComplete") || V(() => {
          L(r, e.get("focusedIndex"))?.blur();
        });
      },
      requestFormSubmit({ computed: e, prop: t, scope: n }) {
        if (!t("name") || !e("isValueComplete")) return;
        z(n)?.form?.requestSubmit();
      },
      autoSubmitIfNeeded({ computed: e, prop: t, scope: n }) {
        if (!t("autoSubmit") || !e("isValueComplete")) return;
        z(n)?.form?.requestSubmit();
      }
    }
  }
});
function be(e, t) {
  let n = t;
  e[0] === t[0] ? n = t[1] : e[0] === t[1] && (n = t[0]);
  const r = n.split("");
  return n = r[r.length - 1], n ?? "";
}
function D(e, t) {
  const n = t || e.length;
  return Array.from({ length: n }).fill("").map((r, i) => e[i] || r);
}
B.number_input.root.variants.size;
const Bt = { sm: "w-8", md: "w-10", lg: "w-11" }, Qt = he("NumberInput", "div", {
  props: {
    id: String,
    name: String,
    modelValue: { type: Number, default: void 0 },
    defaultValue: Number,
    min: Number,
    max: Number,
    step: { type: Number, default: 1 },
    precision: Number,
    format: { type: String, default: "decimal" },
    currency: { type: String, default: "USD" },
    locale: String,
    size: { type: String, default: "md" },
    allowMouseWheel: Boolean,
    invalid: Boolean,
    disabled: Boolean
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { attrs: t, emit: n }) {
    const r = He(() => ({
      style: e.format,
      ...e.format === "currency" && { currency: e.currency },
      ...e.precision !== void 0 && { minimumFractionDigits: e.precision, maximumFractionDigits: e.precision }
    })), i = (g) => g == null ? "" : new Intl.NumberFormat(e.locale ?? "en-US", { ...r.value, maximumFractionDigits: 20 }).format(g), a = Q(i(e.modelValue ?? e.defaultValue)), s = Q(e.modelValue ?? e.defaultValue ?? null);
    ee(() => e.modelValue, (g) => {
      g === void 0 || g === s.value || (s.value = g, a.value = i(g));
    }), ee(() => [e.locale, r.value], () => {
      a.value = i(s.value);
    });
    const { api: c } = Ne(Rt, gt, () => ({
      ids: e.id ? { input: e.id } : void 0,
      value: a.value,
      min: e.min,
      max: e.max,
      step: e.step,
      formatOptions: r.value,
      locale: e.locale,
      allowMouseWheel: e.allowMouseWheel,
      invalid: e.invalid,
      disabled: e.disabled,
      onValueChange: ({ value: g, valueAsNumber: b }) => {
        a.value = g;
        const N = Number.isNaN(b) ? null : b;
        N !== s.value && (s.value = N, n("update:modelValue", N));
      }
    })), u = Be(), d = () => `${Bt[e.size]} h-full shrink-0 inline-flex items-center justify-center select-none text-lg leading-none text-muted-foreground transition-colors motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:bg-accent/80 disabled:pointer-events-none disabled:opacity-50`;
    return () => ({
      forwarded: ["aria-label", "placeholder"],
      class: "inline-flex w-fit",
      attrs: c.value.getRootProps(),
      children: [
        A("div", F(c.value.getControlProps(), { class: Ae(B.number_input.root, { size: e.size }) }), [
          A("button", F(c.value.getDecrementTriggerProps(), { class: d() }), "−"),
          A("input", F(u(c.value.getInputProps()), {
            "aria-label": t["aria-label"],
            placeholder: t.placeholder,
            class: `flex-1 w-full min-w-0 border-x border-input bg-transparent text-center px-2 ${e.size === "lg" ? "text-base" : "text-sm"} placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed`
          })),
          A("button", F(c.value.getIncrementTriggerProps(), { class: d() }), "+")
        ]),
        // The visible input holds formatted text ("$1,200"); submit the number.
        e.name && A("input", { type: "hidden", name: e.name, value: s.value ?? "", disabled: e.disabled })
      ]
    });
  }
}), en = he("InputOTP", "div", {
  recipe: B.input_otp.root,
  props: {
    id: String,
    name: String,
    modelValue: String,
    defaultValue: String,
    length: { type: Number, default: 6 },
    type: { type: String, default: "numeric" },
    mask: Boolean,
    otp: { type: Boolean, default: !0 },
    placeholder: { type: String, default: "○" },
    disabled: Boolean,
    invalid: Boolean,
    required: Boolean
  },
  emits: { "update:modelValue": (e) => !0, complete: (e) => !0 },
  defaults: { role: "group", "aria-label": "One-time passcode" },
  setup(e, { emit: t }) {
    const n = (a = "") => Array.from({ length: e.length }, (s, c) => a[c] ?? ""), r = Q(n(e.modelValue ?? e.defaultValue));
    ee(() => e.modelValue, (a) => {
      a !== void 0 && a !== r.value.join("") && (r.value = n(a));
    });
    const { api: i } = Ne(_t, Ut, () => ({
      id: e.id,
      count: e.length,
      type: e.type,
      mask: e.mask,
      otp: e.otp,
      placeholder: e.placeholder,
      disabled: e.disabled,
      invalid: e.invalid,
      required: e.required,
      value: r.value,
      translations: { inputLabel: (a, s) => `Digit ${a + 1} of ${s}` },
      onValueChange: ({ value: a }) => {
        r.value = a, t("update:modelValue", a.join(""));
      },
      onValueComplete: ({ valueAsString: a }) => t("complete", a)
    }));
    return () => ({
      attrs: i.value.getRootProps(),
      children: [
        ...Array.from({ length: e.length }, (a, s) => A("input", F(i.value.getInputProps({ index: s }), { key: s, class: B.input_otp.slot.base }))),
        e.name && A("input", { type: "hidden", name: e.name, value: r.value.join(""), disabled: e.disabled })
      ]
    });
  }
});
export {
  en as I,
  Qt as N
};
