import { p as V, r as Je, m as x, c as Te } from "./part-D7YzpDsu.js";
import { c as Ye } from "./context-KkQJxA4I.js";
import { p as Ze } from "./overlay-DPxSctgr.js";
import { c as Qe, d as g, A as pe, g as me, i as Ce, B as be, C as ve, f as ze, D as et, x as tt, E as at, o as rt, F as nt } from "./zag-DHpu21T6.js";
import { s as st, k as ot, h as L, l as re, d as lt, c as it, w as D, u as P, r as ut, o as Se, a as N, b as ct, e as ht, F as dt, i as gt } from "./mount-DdHNcGDJ.js";
import { g as ft, s as Ee, c as $, a as pt, b as C, m as $e } from "./number-Dc8z7wwU.js";
import { g as mt, a as Ct, b as bt } from "./get-styles-DJcPdMLX.js";
import { g as Fe } from "./point-D41kxwPR.js";
import { q as ye, a as vt } from "./query-Z7RvwDG0.js";
import { r as H } from "./raf-BdJpLtVt.js";
import { d as St, t as Et, s as Le } from "./form-DS1Z4vXs.js";
import { d as yt } from "./text-selection-CmaBUY0Q.js";
import { t as At } from "./pointer-move-DHQLVltq.js";
import { t as kt } from "./dismissable-layer-DtPoT-M6.js";
import { g as Rt } from "./initial-focus-B5O3vr8t.js";
import { v as Pt } from "./visually-hidden-D4zWbAmo.js";
var wt = Qe("color-picker", [
  "root",
  "label",
  "control",
  "trigger",
  "positioner",
  "content",
  "area",
  "areaThumb",
  "valueText",
  "areaBackground",
  "channelSlider",
  "channelSliderLabel",
  "channelSliderTrack",
  "channelSliderThumb",
  "channelSliderValueText",
  "channelInput",
  "transparencyGrid",
  "swatchGroup",
  "swatchTrigger",
  "swatchIndicator",
  "swatch",
  "eyeDropperTrigger",
  "formatTrigger",
  "formatSelect"
]), b = wt.build(), It = Object.defineProperty, Ot = (e, t, a) => t in e ? It(e, t, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[t] = a, k = (e, t, a) => Ot(e, typeof t != "symbol" ? t + "" : t, a), Nt = (e, t, a) => {
  const r = `linear-gradient(to ${e[+!t]}, transparent, #000)`;
  return {
    areaStyles: {
      backgroundImage: `linear-gradient(to ${e[Number(t)]},rgb(${a},0,0),rgb(${a},255,0))`
    },
    areaGradientStyles: {
      backgroundImage: `linear-gradient(to ${e[Number(t)]},rgb(${a},0,255),rgb(${a},255,255))`,
      WebkitMaskImage: r,
      maskImage: r
    }
  };
}, Vt = (e, t, a) => {
  const r = `linear-gradient(to ${e[+!t]}, transparent, #000)`;
  return {
    areaStyles: {
      backgroundImage: `linear-gradient(to ${e[Number(t)]},rgb(0,${a},0),rgb(255,${a},0))`
    },
    areaGradientStyles: {
      backgroundImage: `linear-gradient(to ${e[Number(t)]},rgb(0,${a},255),rgb(255,${a},255))`,
      WebkitMaskImage: r,
      maskImage: r
    }
  };
}, Tt = (e, t, a) => {
  const r = `linear-gradient(to ${e[+!t]}, transparent, #000)`;
  return {
    areaStyles: {
      backgroundImage: `linear-gradient(to ${e[Number(t)]},rgb(0,0,${a}),rgb(255,0,${a}))`
    },
    areaGradientStyles: {
      backgroundImage: `linear-gradient(to ${e[Number(t)]},rgb(0,255,${a}),rgb(255,255,${a}))`,
      WebkitMaskImage: r,
      maskImage: r
    }
  };
}, $t = (e, t, a) => ({
  areaStyles: {},
  areaGradientStyles: {
    background: [
      `linear-gradient(to ${e[Number(t)]}, hsla(0,0%,0%,1) 0%, hsla(0,0%,0%,0) 50%, hsla(0,0%,100%,0) 50%, hsla(0,0%,100%,1) 100%)`,
      `linear-gradient(to ${e[+!t]},hsl(0,0%,50%),hsla(0,0%,50%,0))`,
      `hsl(${a}, 100%, 50%)`
    ].join(",")
  }
}), Ft = (e, t, a) => ({
  areaStyles: {},
  areaGradientStyles: {
    background: [
      `linear-gradient(to ${e[+!t]}, hsla(0,0%,0%,${a}) 0%, hsla(0,0%,0%,0) 50%, hsla(0,0%,100%,0) 50%, hsla(0,0%,100%,${a}) 100%)`,
      `linear-gradient(to ${e[Number(t)]},hsla(0,100%,50%,${a}),hsla(60,100%,50%,${a}),hsla(120,100%,50%,${a}),hsla(180,100%,50%,${a}),hsla(240,100%,50%,${a}),hsla(300,100%,50%,${a}),hsla(359,100%,50%,${a}))`,
      "hsl(0, 0%, 50%)"
    ].join(",")
  }
}), Lt = (e, t, a) => ({
  areaStyles: {},
  areaGradientStyles: {
    backgroundImage: [
      `linear-gradient(to ${e[+!t]},hsl(0,0%,${a}%),hsla(0,0%,${a}%,0))`,
      `linear-gradient(to ${e[Number(t)]},hsl(0,100%,${a}%),hsl(60,100%,${a}%),hsl(120,100%,${a}%),hsl(180,100%,${a}%),hsl(240,100%,${a}%),hsl(300,100%,${a}%),hsl(360,100%,${a}%))`
    ].join(",")
  }
}), _t = (e, t, a) => ({
  areaStyles: {},
  areaGradientStyles: {
    background: [
      `linear-gradient(to ${e[Number(t)]},hsl(0,0%,0%),hsla(0,0%,0%,0))`,
      `linear-gradient(to ${e[+!t]},hsl(0,0%,100%),hsla(0,0%,100%,0))`,
      `hsl(${a}, 100%, 50%)`
    ].join(",")
  }
}), Dt = (e, t, a) => ({
  areaStyles: {},
  areaGradientStyles: {
    background: [
      `linear-gradient(to ${e[+!t]},hsla(0,0%,0%,${a}),hsla(0,0%,0%,0))`,
      `linear-gradient(to ${e[Number(t)]},hsla(0,100%,50%,${a}),hsla(60,100%,50%,${a}),hsla(120,100%,50%,${a}),hsla(180,100%,50%,${a}),hsla(240,100%,50%,${a}),hsla(300,100%,50%,${a}),hsla(359,100%,50%,${a}))`,
      `linear-gradient(to ${e[+!t]},hsl(0,0%,0%),hsl(0,0%,100%))`
    ].join(",")
  }
}), Ht = (e, t, a) => ({
  areaStyles: {},
  areaGradientStyles: {
    background: [
      `linear-gradient(to ${e[+!t]},hsla(0,0%,100%,${a}),hsla(0,0%,100%,0))`,
      `linear-gradient(to ${e[Number(t)]},hsla(0,100%,50%,${a}),hsla(60,100%,50%,${a}),hsla(120,100%,50%,${a}),hsla(180,100%,50%,${a}),hsla(240,100%,50%,${a}),hsla(300,100%,50%,${a}),hsla(359,100%,50%,${a}))`,
      "#000"
    ].join(",")
  }
});
function Ae(e, t) {
  const { xChannel: a, yChannel: r, dir: n = "ltr" } = t, { zChannel: s } = e.getColorAxes({ xChannel: a, yChannel: r }), i = e.getChannelValue(s), { minValue: l, maxValue: c } = e.getChannelRange(s), f = ["top", n === "rtl" ? "left" : "right"];
  let d = !1, S = { areaStyles: {}, areaGradientStyles: {} }, v = (i - l) / (c - l), R = e.getFormat() === "hsla";
  switch (s) {
    case "red": {
      d = a === "green", S = Nt(f, d, i);
      break;
    }
    case "green": {
      d = a === "red", S = Vt(f, d, i);
      break;
    }
    case "blue": {
      d = a === "red", S = Tt(f, d, i);
      break;
    }
    case "hue": {
      d = a !== "saturation", R ? S = $t(f, d, i) : S = _t(f, d, i);
      break;
    }
    case "saturation": {
      d = a === "hue", R ? S = Ft(f, d, v) : S = Dt(f, d, v);
      break;
    }
    case "brightness": {
      d = a === "hue", S = Ht(f, d, v);
      break;
    }
    case "lightness": {
      d = a === "hue", S = Lt(f, d, i);
      break;
    }
  }
  return S;
}
var xt = (e, t) => {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let a in e) if (e[a] !== t[a]) return !1;
  return !0;
}, ue = class {
  toHexInt() {
    return this.toFormat("rgba").toHexInt();
  }
  getChannelValue(e) {
    if (e in this) return this[e];
    throw new Error("Unsupported color channel: " + e);
  }
  getChannelValuePercent(e, t) {
    const a = t ?? this.getChannelValue(e), { minValue: r, maxValue: n } = this.getChannelRange(e);
    return ft(a, r, n);
  }
  getChannelPercentValue(e, t) {
    const { minValue: a, maxValue: r, step: n } = this.getChannelRange(e), s = pt(t, a, r, n);
    return Ee(s, a, r, n);
  }
  withChannelValue(e, t) {
    const { minValue: a, maxValue: r } = this.getChannelRange(e);
    if (e in this) {
      let n = this.clone();
      return n[e] = $(t, a, r), n;
    }
    throw new Error("Unsupported color channel: " + e);
  }
  getColorAxes(e) {
    let { xChannel: t, yChannel: a } = e, r = t || this.getChannels().find((i) => i !== a), n = a || this.getChannels().find((i) => i !== r), s = this.getChannels().find((i) => i !== r && i !== n);
    return { xChannel: r, yChannel: n, zChannel: s };
  }
  incrementChannel(e, t) {
    const { minValue: a, maxValue: r, step: n } = this.getChannelRange(e), s = Ee(
      $(this.getChannelValue(e) + t, a, r),
      a,
      r,
      n
    );
    return this.withChannelValue(e, s);
  }
  decrementChannel(e, t) {
    return this.incrementChannel(e, -t);
  }
  isEqual(e) {
    return xt(this.toJSON(), e.toJSON()) && this.getChannelValue("alpha") === e.getChannelValue("alpha");
  }
}, Gt = /^#[\da-f]+$/i, Ut = /^rgba?\((.*)\)$/, Bt = /[^#]/gi, _e = class K extends ue {
  constructor(t, a, r, n) {
    super(), k(this, "red", t), k(this, "green", a), k(this, "blue", r), k(this, "alpha", n);
  }
  static parse(t) {
    let a = [];
    if (Gt.test(t) && [4, 5, 7, 9].includes(t.length)) {
      const n = (t.length < 6 ? t.replace(Bt, "$&$&") : t).slice(1).split("");
      for (; n.length > 0; )
        a.push(parseInt(n.splice(0, 2).join(""), 16));
      a[3] = a[3] !== void 0 ? a[3] / 255 : void 0;
    }
    const r = t.match(Ut);
    return r?.[1] && (a = r[1].split(",").map((n) => Number(n.trim())).map((n, s) => $(n, 0, s < 3 ? 255 : 1))), a.length < 3 ? void 0 : new K(a[0], a[1], a[2], a[3] ?? 1);
  }
  toString(t = "css") {
    switch (t) {
      case "hex":
        return "#" + (this.red.toString(16).padStart(2, "0") + this.green.toString(16).padStart(2, "0") + this.blue.toString(16).padStart(2, "0")).toUpperCase();
      case "hexa":
        return "#" + (this.red.toString(16).padStart(2, "0") + this.green.toString(16).padStart(2, "0") + this.blue.toString(16).padStart(2, "0") + Math.round(this.alpha * 255).toString(16).padStart(2, "0")).toUpperCase();
      case "rgb":
        return `rgb(${this.red}, ${this.green}, ${this.blue})`;
      case "css":
      case "rgba":
        return `rgba(${this.red}, ${this.green}, ${this.blue}, ${this.alpha})`;
      case "hsl":
        return this.toHSL().toString("hsl");
      case "hsb":
        return this.toHSB().toString("hsb");
      default:
        return this.toFormat(t).toString(t);
    }
  }
  toFormat(t) {
    switch (t) {
      case "rgba":
        return this;
      case "hsba":
        return this.toHSB();
      case "hsla":
        return this.toHSL();
      default:
        throw new Error("Unsupported color conversion: rgb -> " + t);
    }
  }
  toHexInt() {
    return this.red << 16 | this.green << 8 | this.blue;
  }
  /**
   * Converts an RGB color value to HSB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#From_RGB.
   * @returns An HSBColor object.
   */
  toHSB() {
    const t = this.red / 255, a = this.green / 255, r = this.blue / 255, n = Math.min(t, a, r), s = Math.max(t, a, r), i = s - n, l = s === 0 ? 0 : i / s;
    let c = 0;
    if (i !== 0) {
      switch (s) {
        case t:
          c = (a - r) / i + (a < r ? 6 : 0);
          break;
        case a:
          c = (r - t) / i + 2;
          break;
        case r:
          c = (t - a) / i + 4;
          break;
      }
      c /= 6;
    }
    return new de(
      C(c * 360, 2),
      C(l * 100, 2),
      C(s * 100, 2),
      C(this.alpha, 2)
    );
  }
  /**
   * Converts an RGB color value to HSL.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#From_RGB.
   * @returns An HSLColor object.
   */
  toHSL() {
    const t = this.red / 255, a = this.green / 255, r = this.blue / 255, n = Math.min(t, a, r), s = Math.max(t, a, r), i = (s + n) / 2, l = s - n;
    let c = -1, f = -1;
    if (l === 0)
      c = f = 0;
    else {
      switch (f = l / (i < 0.5 ? s + n : 2 - s - n), s) {
        case t:
          c = (a - r) / l + (a < r ? 6 : 0);
          break;
        case a:
          c = (r - t) / l + 2;
          break;
        case r:
          c = (t - a) / l + 4;
          break;
      }
      c /= 6;
    }
    return new he(
      C(c * 360, 2),
      C(f * 100, 2),
      C(i * 100, 2),
      C(this.alpha, 2)
    );
  }
  clone() {
    return new K(this.red, this.green, this.blue, this.alpha);
  }
  getChannelFormatOptions(t) {
    switch (t) {
      case "red":
      case "green":
      case "blue":
        return { style: "decimal" };
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + t);
    }
  }
  formatChannelValue(t, a) {
    let r = this.getChannelFormatOptions(t), n = this.getChannelValue(t);
    return new Intl.NumberFormat(a, r).format(n);
  }
  getChannelRange(t) {
    switch (t) {
      case "red":
      case "green":
      case "blue":
        return { minValue: 0, maxValue: 255, step: 1, pageSize: 17 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        throw new Error("Unknown color channel: " + t);
    }
  }
  toJSON() {
    return { r: this.red, g: this.green, b: this.blue, a: this.alpha };
  }
  getFormat() {
    return "rgba";
  }
  getChannels() {
    return K.colorChannels;
  }
};
k(_e, "colorChannels", ["red", "green", "blue"]);
var ce = _e, Mt = /hsl\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsla\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/, De = class J extends ue {
  constructor(t, a, r, n) {
    super(), k(this, "hue", t), k(this, "saturation", a), k(this, "lightness", r), k(this, "alpha", n);
  }
  static parse(t) {
    let a;
    if (a = t.match(Mt)) {
      const [r, n, s, i] = (a[1] ?? a[2]).split(",").map((l) => Number(l.trim().replace("%", "")));
      return new J($e(r, 360), $(n, 0, 100), $(s, 0, 100), $(i ?? 1, 0, 1));
    }
  }
  toString(t = "css") {
    switch (t) {
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsl":
        return `hsl(${this.hue}, ${C(this.saturation, 2)}%, ${C(this.lightness, 2)}%)`;
      case "css":
      case "hsla":
        return `hsla(${this.hue}, ${C(this.saturation, 2)}%, ${C(this.lightness, 2)}%, ${this.alpha})`;
      case "hsb":
        return this.toHSB().toString("hsb");
      case "rgb":
        return this.toRGB().toString("rgb");
      default:
        return this.toFormat(t).toString(t);
    }
  }
  toFormat(t) {
    switch (t) {
      case "hsla":
        return this;
      case "hsba":
        return this.toHSB();
      case "rgba":
        return this.toRGB();
      default:
        throw new Error("Unsupported color conversion: hsl -> " + t);
    }
  }
  /**
   * Converts a HSL color to HSB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_HSV.
   * @returns An HSBColor object.
   */
  toHSB() {
    let t = this.saturation / 100, a = this.lightness / 100, r = a + t * Math.min(a, 1 - a);
    return t = r === 0 ? 0 : 2 * (1 - a / r), new de(
      C(this.hue, 2),
      C(t * 100, 2),
      C(r * 100, 2),
      C(this.alpha, 2)
    );
  }
  /**
   * Converts a HSL color to RGB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative.
   * @returns An RGBColor object.
   */
  toRGB() {
    let t = this.hue, a = this.saturation / 100, r = this.lightness / 100, n = a * Math.min(r, 1 - r), s = (i, l = (i + t / 30) % 12) => r - n * Math.max(Math.min(l - 3, 9 - l, 1), -1);
    return new ce(
      Math.round(s(0) * 255),
      Math.round(s(8) * 255),
      Math.round(s(4) * 255),
      C(this.alpha, 2)
    );
  }
  clone() {
    return new J(this.hue, this.saturation, this.lightness, this.alpha);
  }
  getChannelFormatOptions(t) {
    switch (t) {
      case "hue":
        return { style: "unit", unit: "degree", unitDisplay: "narrow" };
      case "saturation":
      case "lightness":
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + t);
    }
  }
  formatChannelValue(t, a) {
    let r = this.getChannelFormatOptions(t), n = this.getChannelValue(t);
    return (t === "saturation" || t === "lightness") && (n /= 100), new Intl.NumberFormat(a, r).format(n);
  }
  getChannelRange(t) {
    switch (t) {
      case "hue":
        return { minValue: 0, maxValue: 360, step: 1, pageSize: 15 };
      case "saturation":
      case "lightness":
        return { minValue: 0, maxValue: 100, step: 1, pageSize: 10 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        throw new Error("Unknown color channel: " + t);
    }
  }
  toJSON() {
    return { h: this.hue, s: this.saturation, l: this.lightness, a: this.alpha };
  }
  getFormat() {
    return "hsla";
  }
  getChannels() {
    return J.colorChannels;
  }
};
k(De, "colorChannels", ["hue", "saturation", "lightness"]);
var he = De, Wt = /hsb\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsba\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/, He = class Y extends ue {
  constructor(t, a, r, n) {
    super(), k(this, "hue", t), k(this, "saturation", a), k(this, "brightness", r), k(this, "alpha", n);
  }
  static parse(t) {
    let a;
    if (a = t.match(Wt)) {
      const [r, n, s, i] = (a[1] ?? a[2]).split(",").map((l) => Number(l.trim().replace("%", "")));
      return new Y($e(r, 360), $(n, 0, 100), $(s, 0, 100), $(i ?? 1, 0, 1));
    }
  }
  toString(t = "css") {
    switch (t) {
      case "css":
        return this.toHSL().toString("css");
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsb":
        return `hsb(${this.hue}, ${C(this.saturation, 2)}%, ${C(this.brightness, 2)}%)`;
      case "hsba":
        return `hsba(${this.hue}, ${C(this.saturation, 2)}%, ${C(this.brightness, 2)}%, ${this.alpha})`;
      case "hsl":
        return this.toHSL().toString("hsl");
      case "rgb":
        return this.toRGB().toString("rgb");
      default:
        return this.toFormat(t).toString(t);
    }
  }
  toFormat(t) {
    switch (t) {
      case "hsba":
        return this;
      case "hsla":
        return this.toHSL();
      case "rgba":
        return this.toRGB();
      default:
        throw new Error("Unsupported color conversion: hsb -> " + t);
    }
  }
  /**
   * Converts a HSB color to HSL.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_HSL.
   * @returns An HSLColor object.
   */
  toHSL() {
    let t = this.saturation / 100, a = this.brightness / 100, r = a * (1 - t / 2);
    return t = r === 0 || r === 1 ? 0 : (a - r) / Math.min(r, 1 - r), new he(
      C(this.hue, 2),
      C(t * 100, 2),
      C(r * 100, 2),
      C(this.alpha, 2)
    );
  }
  /**
   * Converts a HSV color value to RGB.
   * Conversion formula adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_RGB_alternative.
   * @returns An RGBColor object.
   */
  toRGB() {
    let t = this.hue, a = this.saturation / 100, r = this.brightness / 100, n = (s, i = (s + t / 60) % 6) => r - a * r * Math.max(Math.min(i, 4 - i, 1), 0);
    return new ce(
      Math.round(n(5) * 255),
      Math.round(n(3) * 255),
      Math.round(n(1) * 255),
      C(this.alpha, 2)
    );
  }
  clone() {
    return new Y(this.hue, this.saturation, this.brightness, this.alpha);
  }
  getChannelFormatOptions(t) {
    switch (t) {
      case "hue":
        return { style: "unit", unit: "degree", unitDisplay: "narrow" };
      case "saturation":
      case "brightness":
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + t);
    }
  }
  formatChannelValue(t, a) {
    let r = this.getChannelFormatOptions(t), n = this.getChannelValue(t);
    return (t === "saturation" || t === "brightness") && (n /= 100), new Intl.NumberFormat(a, r).format(n);
  }
  getChannelRange(t) {
    switch (t) {
      case "hue":
        return { minValue: 0, maxValue: 360, step: 1, pageSize: 15 };
      case "saturation":
      case "brightness":
        return { minValue: 0, maxValue: 100, step: 1, pageSize: 10 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        throw new Error("Unknown color channel: " + t);
    }
  }
  toJSON() {
    return { h: this.hue, s: this.saturation, b: this.brightness, a: this.alpha };
  }
  getFormat() {
    return "hsba";
  }
  getChannels() {
    return Y.colorChannels;
  }
};
k(He, "colorChannels", ["hue", "saturation", "brightness"]);
var de = He, qt = "aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,black:000000,blanchedalmond:ffebcd,blue:0000ff,blueviolet:8a2be2,brown:a52a2a,burlywood:deb887,cadetblue:5f9ea0,chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:808080,green:008000,greenyellow:adff2f,honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,lightgoldenrodyellow:fafad2,lightgrey:d3d3d3,lightgreen:90ee90,lightpink:ffb6c1,lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370d8,mediumseagreen:3cb371,mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:000080,oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ffa500,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,palegreen:98fb98,paleturquoise:afeeee,palevioletred:d87093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,pink:ffc0cb,plum:dda0dd,powderblue:b0e0e6,purple:800080,rebeccapurple:663399,red:ff0000,rosybrown:bc8f8f,royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,snow:fffafa,springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:008080,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffff00,yellowgreen:9acd32", jt = (e) => {
  const t = /* @__PURE__ */ new Map(), a = e.split(",");
  for (let r = 0; r < a.length; r++) {
    const [n, s] = a[r].split(":");
    t.set(n, `#${s}`), n.includes("gray") && t.set(n.replace("gray", "grey"), `#${s}`);
  }
  return t;
}, ke = jt(qt), F = (e) => {
  if (ke.has(e))
    return F(ke.get(e));
  const t = ce.parse(e) || de.parse(e) || he.parse(e);
  if (!t) {
    const a = new Error("Invalid color value: " + e);
    throw Error.captureStackTrace?.(a, F), a;
  }
  return t;
}, Re = (e) => typeof e == "string" ? F(e) : e, Xt = (e) => e.ids?.root ?? `color-picker:${e.id}`, Pe = (e) => e.ids?.label ?? `color-picker:${e.id}:label`, se = (e) => e.ids?.hiddenInput ?? `color-picker:${e.id}:hidden-input`, xe = (e) => e.ids?.control ?? `color-picker:${e.id}:control`, Ge = (e) => e.ids?.trigger ?? `color-picker:${e.id}:trigger`, oe = (e) => e.ids?.content ?? `color-picker:${e.id}:content`, Ue = (e) => e.ids?.positioner ?? `color-picker:${e.id}:positioner`, Kt = (e) => e.ids?.formatSelect ?? `color-picker:${e.id}:format-select`, Be = (e) => e.ids?.area ?? `color-picker:${e.id}:area`, Jt = (e) => e.ids?.areaGradient ?? `color-picker:${e.id}:area-gradient`, Me = (e) => e.ids?.areaThumb ?? `color-picker:${e.id}:area-thumb`, We = (e, t) => e.ids?.channelSliderTrack?.(t) ?? `color-picker:${e.id}:slider-track:${t}`, le = (e, t) => e.ids?.channelSliderThumb?.(t) ?? `color-picker:${e.id}:slider-thumb:${t}`, Z = (e) => e.getById(oe(e)), Yt = (e) => e.getById(Me(e)), Zt = (e, t) => e.getById(le(e, t)), Qt = (e) => e.getById(Kt(e)), we = (e) => e.getById(se(e)), zt = (e) => e.getById(Be(e)), ea = (e, t, a) => {
  const r = zt(e);
  if (!r) return;
  const { getPercentValue: n } = Fe(t, r);
  return {
    x: n({ dir: a, orientation: "horizontal" }),
    y: n({ orientation: "vertical" })
  };
}, qe = (e) => e.getById(xe(e)), ne = (e) => e.getById(Ge(e)), ta = (e) => e.getById(Ue(e)), aa = (e, t) => e.getById(We(e, t)), ra = (e, t, a, r) => {
  const n = aa(e, a);
  if (!n) return;
  const { getPercentValue: s } = Fe(t, n);
  return {
    x: s({ dir: r, orientation: "horizontal" }),
    y: s({ orientation: "vertical" })
  };
}, na = (e) => [
  ...ye(Z(e), "input[data-channel]"),
  ...ye(qe(e), "input[data-channel]")
];
function sa(e, t) {
  switch (t) {
    case "hue":
      return F(`hsl(${e.getChannelValue("hue")}, 100%, 50%)`);
    case "lightness":
    case "brightness":
    case "saturation":
    case "red":
    case "green":
    case "blue":
      return e.withChannelValue("alpha", 1);
    case "alpha":
      return e;
    default:
      throw new Error("Unknown color channel: " + t);
  }
}
function ie(e, t) {
  if (t == null) return "";
  if (t === "hex")
    return e.toString("hex");
  if (t === "css")
    return e.toString("css");
  if (t in e)
    return e.getChannelValue(t).toString();
  const a = e.getFormat() === "hsla";
  switch (t) {
    case "hue":
      return a ? e.toFormat("hsla").getChannelValue("hue").toString() : e.toFormat("hsba").getChannelValue("hue").toString();
    case "saturation":
      return a ? e.toFormat("hsla").getChannelValue("saturation").toString() : e.toFormat("hsba").getChannelValue("saturation").toString();
    case "lightness":
      return e.toFormat("hsla").getChannelValue("lightness").toString();
    case "brightness":
      return e.toFormat("hsba").getChannelValue("brightness").toString();
    case "red":
    case "green":
    case "blue":
      return e.toFormat("rgba").getChannelValue(t).toString();
    default:
      return e.getChannelValue(t).toString();
  }
}
function oa(e, t) {
  switch (t) {
    case "hex":
      const a = F("#000000"), r = F("#FFFFFF");
      return {
        minValue: a.toHexInt(),
        maxValue: r.toHexInt(),
        pageSize: 10,
        step: 1
      };
    case "css":
      return;
    case "hue":
    case "saturation":
    case "lightness":
      return e.toFormat("hsla").getChannelRange(t);
    case "brightness":
      return e.toFormat("hsba").getChannelRange(t);
    case "red":
    case "green":
    case "blue":
      return e.toFormat("rgba").getChannelRange(t);
    default:
      return e.getChannelRange(t);
  }
}
function la(e, t) {
  return e === "vertical" ? "top" : t === "ltr" ? "right" : "left";
}
var ia = (e) => {
  const { channel: t, value: a, dir: r, orientation: n } = e, s = la(n, r), { minValue: i, maxValue: l } = a.getChannelRange(t);
  switch (t) {
    case "hue":
      return `linear-gradient(to ${s}, rgb(255, 0, 0) 0%, rgb(255, 255, 0) 17%, rgb(0, 255, 0) 33%, rgb(0, 255, 255) 50%, rgb(0, 0, 255) 67%, rgb(255, 0, 255) 83%, rgb(255, 0, 0) 100%)`;
    case "lightness": {
      let c = a.withChannelValue(t, i).toString("css"), f = a.withChannelValue(t, (l - i) / 2).toString("css"), d = a.withChannelValue(t, l).toString("css");
      return `linear-gradient(to ${s}, ${c}, ${f}, ${d})`;
    }
    case "saturation":
    case "brightness":
    case "red":
    case "green":
    case "blue":
    case "alpha": {
      let c = a.withChannelValue(t, i).toString("css"), f = a.withChannelValue(t, l).toString("css");
      return `linear-gradient(to ${s}, ${c}, ${f})`;
    }
    default:
      throw new Error("Unknown color channel: " + t);
  }
};
function ua(e, t) {
  const { context: a, send: r, prop: n, computed: s, state: i, scope: l } = e, c = a.get("value"), f = a.get("format"), d = s("areaValue"), S = s("valueAsString"), v = s("disabled"), R = !!n("readOnly"), T = !!n("invalid"), ge = !!n("required"), A = s("interactive"), je = i.hasTag("dragging"), _ = i.hasTag("open"), W = i.hasTag("focused"), ee = (u) => {
    const o = d.getChannels();
    return {
      xChannel: u.xChannel ?? o[1],
      yChannel: u.yChannel ?? o[2]
    };
  }, G = a.get("currentPlacement"), fe = G ? mt(G) : void 0, Xe = Ct({
    ...n("positioning"),
    placement: G
  });
  function q(u) {
    const o = Re(u.value).toFormat(a.get("format"));
    return {
      value: o,
      valueAsString: o.toString("hex"),
      checked: o.isEqual(c),
      disabled: u.disabled || !A
    };
  }
  return {
    dragging: je,
    open: _,
    valueAsString: S,
    value: c,
    inline: !!n("inline"),
    setOpen(u) {
      n("inline") || i.hasTag("open") === u || r({ type: u ? "OPEN" : "CLOSE" });
    },
    setValue(u) {
      r({ type: "VALUE.SET", value: Re(u), src: "set-color" });
    },
    getChannelValue(u) {
      return ie(c, u);
    },
    getChannelValueText(u, o) {
      return c.formatChannelValue(u, o);
    },
    setChannelValue(u, o) {
      const h = c.withChannelValue(u, o);
      r({ type: "VALUE.SET", value: h, src: "set-channel" });
    },
    format: a.get("format"),
    setFormat(u) {
      const o = c.toFormat(u);
      r({ type: "VALUE.SET", value: o, src: "set-format" });
    },
    alpha: c.getChannelValue("alpha"),
    setAlpha(u) {
      const o = c.withChannelValue("alpha", u);
      r({ type: "VALUE.SET", value: o, src: "set-alpha" });
    },
    getRootProps() {
      return t.element({
        ...b.root.attrs,
        dir: n("dir"),
        id: Xt(l),
        "data-disabled": g(v),
        "data-readonly": g(R),
        "data-invalid": g(T),
        style: {
          "--value": c.toString("css")
        }
      });
    },
    getLabelProps() {
      return t.element({
        ...b.label.attrs,
        dir: n("dir"),
        id: Pe(l),
        htmlFor: se(l),
        "data-disabled": g(v),
        "data-readonly": g(R),
        "data-invalid": g(T),
        "data-required": g(ge),
        "data-focus": g(W),
        onClick(u) {
          u.preventDefault(), vt(qe(l), "[data-channel=hex]")?.focus({ preventScroll: !0 });
        }
      });
    },
    getControlProps() {
      return t.element({
        ...b.control.attrs,
        id: xe(l),
        dir: n("dir"),
        "data-disabled": g(v),
        "data-readonly": g(R),
        "data-invalid": g(T),
        "data-state": _ ? "open" : "closed",
        "data-focus": g(W)
      });
    },
    getTriggerProps() {
      return t.button({
        ...b.trigger.attrs,
        id: Ge(l),
        dir: n("dir"),
        disabled: v,
        "aria-label": `select color. current color is ${S}`,
        "aria-controls": oe(l),
        "aria-labelledby": Pe(l),
        "aria-haspopup": n("inline") ? void 0 : "dialog",
        "data-disabled": g(v),
        "data-readonly": g(R),
        "data-invalid": g(T),
        "data-placement": G,
        "data-side": fe,
        "aria-expanded": _,
        "data-state": _ ? "open" : "closed",
        "data-focus": g(W),
        type: "button",
        onClick() {
          A && r({ type: "TRIGGER.CLICK" });
        },
        onBlur() {
          A && r({ type: "TRIGGER.BLUR" });
        },
        style: {
          position: "relative"
        }
      });
    },
    getPositionerProps() {
      return t.element({
        ...b.positioner.attrs,
        id: Ue(l),
        dir: n("dir"),
        style: Xe.floating
      });
    },
    getContentProps() {
      return t.element({
        ...b.content.attrs,
        id: oe(l),
        dir: n("dir"),
        role: n("inline") ? void 0 : "dialog",
        tabIndex: -1,
        "data-placement": G,
        "data-side": fe,
        "data-state": _ ? "open" : "closed",
        hidden: !_
      });
    },
    getValueTextProps() {
      return t.element({
        ...b.valueText.attrs,
        dir: n("dir"),
        "data-disabled": g(v),
        "data-focus": g(W)
      });
    },
    getAreaProps(u = {}) {
      const { xChannel: o, yChannel: h } = ee(u), { areaStyles: m } = Ae(d, {
        xChannel: o,
        yChannel: h,
        dir: n("dir")
      });
      return t.element({
        ...b.area.attrs,
        id: Be(l),
        role: "group",
        "data-invalid": g(T),
        "data-disabled": g(v),
        "data-readonly": g(R),
        onPointerDown(p) {
          if (!A || !Ce(p) || be(p)) return;
          const y = ve(p);
          r({ type: "AREA.POINTER_DOWN", point: y, channel: { xChannel: o, yChannel: h }, id: "area" }), p.preventDefault();
        },
        style: {
          position: "relative",
          touchAction: "none",
          forcedColorAdjust: "none",
          ...m
        }
      });
    },
    getAreaBackgroundProps(u = {}) {
      const { xChannel: o, yChannel: h } = ee(u), { areaGradientStyles: m } = Ae(d, {
        xChannel: o,
        yChannel: h,
        dir: n("dir")
      });
      return t.element({
        ...b.areaBackground.attrs,
        id: Jt(l),
        "data-invalid": g(T),
        "data-disabled": g(v),
        "data-readonly": g(R),
        style: {
          position: "relative",
          touchAction: "none",
          forcedColorAdjust: "none",
          ...m
        }
      });
    },
    getAreaThumbProps(u = {}) {
      const { xChannel: o, yChannel: h } = ee(u), m = { xChannel: o, yChannel: h }, p = d.getChannelValuePercent(o), y = 1 - d.getChannelValuePercent(h), B = n("dir") === "rtl" ? 1 - p : p, j = d.getChannelValue(o), te = d.getChannelValue(h), X = d.withChannelValue("alpha", 1).toString("css");
      return t.element({
        ...b.areaThumb.attrs,
        id: Me(l),
        dir: n("dir"),
        tabIndex: v ? void 0 : 0,
        "data-disabled": g(v),
        "data-invalid": g(T),
        "data-readonly": g(R),
        role: "slider",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": j,
        "aria-label": `${o} and ${h}`,
        "aria-roledescription": "2d slider",
        "aria-valuetext": `${o} ${j}, ${h} ${te}`,
        style: {
          position: "absolute",
          left: `${B * 100}%`,
          top: `${y * 100}%`,
          transform: "translate(-50%, -50%)",
          touchAction: "none",
          forcedColorAdjust: "none",
          "--color": X,
          background: X
        },
        onFocus() {
          A && r({ type: "AREA.FOCUS", id: "area", channel: m });
        },
        onKeyDown(I) {
          if (I.defaultPrevented || !A) return;
          const O = pe(I), M = {
            ArrowUp() {
              r({ type: "AREA.ARROW_UP", channel: m, step: O });
            },
            ArrowDown() {
              r({ type: "AREA.ARROW_DOWN", channel: m, step: O });
            },
            ArrowLeft() {
              r({ type: "AREA.ARROW_LEFT", channel: m, step: O });
            },
            ArrowRight() {
              r({ type: "AREA.ARROW_RIGHT", channel: m, step: O });
            },
            PageUp() {
              r({ type: "AREA.PAGE_UP", channel: m, step: O });
            },
            PageDown() {
              r({ type: "AREA.PAGE_DOWN", channel: m, step: O });
            },
            Escape(ae) {
              ae.stopPropagation();
            }
          }[me(I, {
            dir: n("dir")
          })];
          M && (M(I), I.preventDefault());
        }
      });
    },
    getTransparencyGridProps(u = {}) {
      const { size: o = "12px" } = u;
      return t.element({
        ...b.transparencyGrid.attrs,
        style: {
          "--size": o,
          width: "100%",
          height: "100%",
          position: "absolute",
          backgroundColor: "#fff",
          backgroundImage: "conic-gradient(#eeeeee 0 25%, transparent 0 50%, #eeeeee 0 75%, transparent 0)",
          backgroundSize: "var(--size) var(--size)",
          inset: "0px",
          zIndex: "auto",
          pointerEvents: "none"
        }
      });
    },
    getChannelSliderProps(u) {
      const { orientation: o = "horizontal", channel: h, format: m } = u;
      return t.element({
        ...b.channelSlider.attrs,
        "data-channel": h,
        "data-orientation": o,
        role: "presentation",
        onPointerDown(p) {
          if (!A || !Ce(p) || be(p)) return;
          const y = ve(p);
          r({ type: "CHANNEL_SLIDER.POINTER_DOWN", channel: h, format: m, point: y, id: h, orientation: o }), p.preventDefault();
        },
        style: {
          position: "relative",
          touchAction: "none"
        }
      });
    },
    getChannelSliderTrackProps(u) {
      const { orientation: o = "horizontal", channel: h, format: m } = u, p = m ? c.toFormat(m) : d;
      return t.element({
        ...b.channelSliderTrack.attrs,
        id: We(l, h),
        role: "group",
        "data-channel": h,
        "data-orientation": o,
        style: {
          position: "relative",
          forcedColorAdjust: "none",
          backgroundImage: ia({
            orientation: o,
            channel: h,
            dir: n("dir"),
            value: p
          })
        }
      });
    },
    getChannelSliderLabelProps(u) {
      const { channel: o } = u;
      return t.element({
        ...b.channelSliderLabel.attrs,
        "data-channel": o,
        onClick(h) {
          if (!A) return;
          h.preventDefault();
          const m = le(l, o);
          l.getById(m)?.focus({ preventScroll: !0 });
        },
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getChannelSliderValueTextProps(u) {
      return t.element({
        ...b.channelSliderValueText.attrs,
        "data-channel": u.channel
      });
    },
    getChannelSliderThumbProps(u) {
      const { orientation: o = "horizontal", channel: h, format: m } = u, p = m ? c.toFormat(m) : d, y = p.getChannelRange(h), U = p.getChannelValue(h), B = (U - y.minValue) / (y.maxValue - y.minValue), j = n("dir") === "rtl", te = o === "horizontal" && j ? 1 - B : B, X = o === "horizontal" ? { left: `${te * 100}%`, top: "50%" } : { top: `${B * 100}%`, left: "50%" };
      return t.element({
        ...b.channelSliderThumb.attrs,
        id: le(l, h),
        role: "slider",
        "aria-label": h,
        tabIndex: v ? void 0 : 0,
        "data-channel": h,
        "data-disabled": g(v),
        "data-orientation": o,
        "aria-disabled": g(v),
        "aria-orientation": o,
        "aria-valuemax": y.maxValue,
        "aria-valuemin": y.minValue,
        "aria-valuenow": U,
        "aria-valuetext": `${h} ${U}`,
        style: {
          forcedColorAdjust: "none",
          position: "absolute",
          background: sa(d, h).toString("css"),
          ...X
        },
        onFocus() {
          A && r({ type: "CHANNEL_SLIDER.FOCUS", channel: h });
        },
        onKeyDown(I) {
          if (I.defaultPrevented || !A) return;
          const O = pe(I) * y.step, M = {
            ArrowUp() {
              r({ type: "CHANNEL_SLIDER.ARROW_UP", channel: h, step: O });
            },
            ArrowDown() {
              r({ type: "CHANNEL_SLIDER.ARROW_DOWN", channel: h, step: O });
            },
            ArrowLeft() {
              r({ type: "CHANNEL_SLIDER.ARROW_LEFT", channel: h, step: O });
            },
            ArrowRight() {
              r({ type: "CHANNEL_SLIDER.ARROW_RIGHT", channel: h, step: O });
            },
            PageUp() {
              r({ type: "CHANNEL_SLIDER.PAGE_UP", channel: h });
            },
            PageDown() {
              r({ type: "CHANNEL_SLIDER.PAGE_DOWN", channel: h });
            },
            Home() {
              r({ type: "CHANNEL_SLIDER.HOME", channel: h });
            },
            End() {
              r({ type: "CHANNEL_SLIDER.END", channel: h });
            },
            Escape(ae) {
              ae.stopPropagation();
            }
          }[me(I, {
            dir: n("dir")
          })];
          M && (M(I), I.preventDefault());
        }
      });
    },
    getChannelInputProps(u) {
      const { channel: o } = u, h = o === "hex" || o === "css", m = oa(c, o);
      return t.input({
        ...b.channelInput.attrs,
        dir: n("dir"),
        type: h ? "text" : "number",
        "data-channel": o,
        "aria-label": o,
        spellCheck: !1,
        autoComplete: "off",
        disabled: v,
        "data-disabled": g(v),
        "data-invalid": g(T),
        "data-readonly": g(R),
        readOnly: R,
        defaultValue: ie(c, o),
        min: m?.minValue,
        max: m?.maxValue,
        step: m?.step,
        onBeforeInput(p) {
          if (h || !A) return;
          p.currentTarget.value.match(/[^0-9.]/g) && p.preventDefault();
        },
        onFocus(p) {
          A && (r({ type: "CHANNEL_INPUT.FOCUS", channel: o }), p.currentTarget.select());
        },
        onBlur(p) {
          if (!A) return;
          const y = h ? p.currentTarget.value : p.currentTarget.valueAsNumber;
          r({ type: "CHANNEL_INPUT.BLUR", channel: o, value: y, isTextField: h });
        },
        onKeyDown(p) {
          if (!p.defaultPrevented && A && p.key === "Enter") {
            const y = h ? p.currentTarget.value : p.currentTarget.valueAsNumber;
            r({ type: "CHANNEL_INPUT.CHANGE", channel: o, value: y, isTextField: h }), p.preventDefault();
          }
        },
        style: {
          appearance: "none",
          WebkitAppearance: "none",
          MozAppearance: "textfield"
        }
      });
    },
    getHiddenInputProps() {
      return t.input({
        type: "text",
        disabled: v,
        name: n("name"),
        tabIndex: -1,
        readOnly: R,
        required: ge,
        id: se(l),
        style: Pt,
        defaultValue: S
      });
    },
    getEyeDropperTriggerProps() {
      return t.button({
        ...b.eyeDropperTrigger.attrs,
        type: "button",
        dir: n("dir"),
        disabled: v,
        "data-disabled": g(v),
        "data-invalid": g(T),
        "data-readonly": g(R),
        "aria-label": "Pick a color from the screen",
        onClick() {
          A && r({ type: "EYEDROPPER.CLICK" });
        }
      });
    },
    getSwatchGroupProps() {
      return t.element({
        ...b.swatchGroup.attrs,
        role: "group"
      });
    },
    getSwatchTriggerState: q,
    getSwatchTriggerProps(u) {
      const o = q(u);
      return t.button({
        ...b.swatchTrigger.attrs,
        disabled: o.disabled,
        dir: n("dir"),
        type: "button",
        "aria-label": `select ${o.valueAsString} as the color`,
        "data-state": o.checked ? "checked" : "unchecked",
        "data-value": o.valueAsString,
        "data-disabled": g(o.disabled),
        onClick() {
          o.disabled || r({ type: "SWATCH_TRIGGER.CLICK", value: o.value });
        },
        style: {
          "--color": o.valueAsString,
          position: "relative"
        }
      });
    },
    getSwatchIndicatorProps(u) {
      const o = q(u);
      return t.element({
        ...b.swatchIndicator.attrs,
        dir: n("dir"),
        hidden: !o.checked
      });
    },
    getSwatchProps(u) {
      const { respectAlpha: o = !0 } = u, h = q(u), m = h.value.toString(o ? "css" : "hex");
      return t.element({
        ...b.swatch.attrs,
        dir: n("dir"),
        "data-state": h.checked ? "checked" : "unchecked",
        "data-value": h.valueAsString,
        style: {
          "--color": m,
          position: "relative",
          background: m
        }
      });
    },
    getFormatTriggerProps() {
      return t.button({
        ...b.formatTrigger.attrs,
        dir: n("dir"),
        type: "button",
        "aria-label": `change color format to ${Ie(f)}`,
        onClick(u) {
          if (u.currentTarget.disabled) return;
          const o = Ie(f);
          r({ type: "FORMAT.SET", format: o, src: "format-trigger" });
        }
      });
    },
    getFormatSelectProps() {
      return t.select({
        ...b.formatSelect.attrs,
        "aria-label": "change color format",
        dir: n("dir"),
        defaultValue: n("format"),
        disabled: v,
        onChange(u) {
          const o = ha(u.currentTarget.value);
          r({ type: "FORMAT.SET", format: o, src: "format-select" });
        }
      });
    }
  };
}
var Q = ["hsba", "hsla", "rgba"], ca = new RegExp(`^(${Q.join("|")})$`);
function Ie(e) {
  const t = Q.indexOf(e);
  return Q[t + 1] ?? Q[0];
}
function ha(e) {
  if (ca.test(e)) return e;
  throw new Error(`Unsupported color format: ${e}`);
}
var z = (e) => F(e), da = /^[0-9a-fA-F]{3,8}$/;
function ga(e) {
  return da.test(e);
}
function fa(e) {
  return e.startsWith("#") ? e : ga(e) ? `#${e}` : e;
}
var { and: pa } = tt(), ma = (e) => {
  let t = "";
  for (const a in e) t += `${a}:${e[a] ?? ""};`;
  return t;
}, Oe = z("#000000"), Ca = ze({
  props({ props: e }) {
    const t = e.value ?? e.defaultValue ?? Oe;
    return {
      dir: "ltr",
      defaultValue: Oe,
      defaultFormat: t.getFormat(),
      openAutoFocus: !0,
      ...e,
      positioning: {
        placement: "bottom",
        ...e.positioning
      }
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") || e("inline") ? "open" : "idle";
  },
  context({ prop: e, bindable: t, getContext: a }) {
    return {
      value: t(() => ({
        defaultValue: e("defaultValue").toFormat(e("format") ?? e("defaultFormat")),
        value: e("value")?.toFormat(e("format") ?? e("defaultFormat")),
        isEqual(r, n) {
          return n != null && r.isEqual(n);
        },
        hash(r) {
          return ma(r.toJSON());
        },
        onChange(r) {
          const s = a().get("format");
          e("onValueChange")?.({ value: r, valueAsString: r.toString(s) });
        }
      })),
      format: t(() => ({
        defaultValue: e("defaultFormat"),
        value: e("format"),
        onChange(r) {
          e("onFormatChange")?.({ format: r });
        }
      })),
      activeId: t(() => ({ defaultValue: null })),
      activeChannel: t(() => ({ defaultValue: null })),
      activeOrientation: t(() => ({ defaultValue: null })),
      fieldsetDisabled: t(() => ({ defaultValue: !1 })),
      restoreFocus: t(() => ({ defaultValue: !0 })),
      currentPlacement: t(() => ({
        defaultValue: void 0
      }))
    };
  },
  computed: {
    rtl: ({ prop: e }) => e("dir") === "rtl",
    disabled: ({ prop: e, context: t }) => !!e("disabled") || t.get("fieldsetDisabled"),
    interactive: ({ prop: e }) => !(e("disabled") || e("readOnly")),
    valueAsString: ({ context: e }) => e.get("value").toString(e.get("format")),
    areaValue: ({ context: e }) => {
      const t = e.get("format").startsWith("hsl") ? "hsla" : "hsba";
      return e.get("value").toFormat(t);
    }
  },
  effects: ["trackFormControl"],
  watch({ prop: e, context: t, action: a, track: r }) {
    r([() => t.hash("value")], () => {
      a(["syncInputElements", "dispatchChangeEvent"]);
    }), r([() => t.get("format")], () => {
      a(["syncFormatSelectElement", "syncValueWithFormat"]);
    }), r([() => e("open")], () => {
      a(["toggleVisibility"]);
    });
  },
  on: {
    "VALUE.SET": {
      actions: ["setValue"]
    },
    "FORMAT.SET": {
      actions: ["setFormat"]
    },
    "CHANNEL_INPUT.CHANGE": {
      actions: ["setChannelColorFromInput"]
    },
    "EYEDROPPER.CLICK": {
      actions: ["openEyeDropper"]
    },
    "SWATCH_TRIGGER.CLICK": {
      actions: ["setValue"]
    }
  },
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["setInitialFocus"]
        },
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setInitialFocus"]
          }
        ],
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setInitialFocus"]
          }
        ],
        "CHANNEL_INPUT.FOCUS": {
          target: "focused",
          actions: ["setActiveChannel"]
        }
      }
    },
    focused: {
      id: "color-picker-focused",
      tags: ["closed", "focused"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["setInitialFocus"]
        },
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setInitialFocus"]
          }
        ],
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setInitialFocus"]
          }
        ],
        "CHANNEL_INPUT.FOCUS": {
          actions: ["setActiveChannel"]
        },
        "CHANNEL_INPUT.BLUR": {
          target: "idle",
          actions: ["setChannelColorFromInput"]
        },
        "TRIGGER.BLUR": {
          target: "idle"
        }
      }
    },
    open: {
      tags: ["open"],
      effects: ["trackPositioning", "trackDismissableElement"],
      initial: "idle",
      on: {
        "CONTROLLED.CLOSE": [
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: ["setReturnFocus"]
          },
          {
            target: "idle"
          }
        ],
        INTERACT_OUTSIDE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: ["invokeOnClose", "setReturnFocus"]
          },
          {
            target: "idle",
            actions: ["invokeOnClose"]
          }
        ],
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "idle",
            actions: ["invokeOnClose"]
          }
        ]
      },
      states: {
        idle: {
          on: {
            "TRIGGER.CLICK": [
              {
                guard: "isOpenControlled",
                actions: ["invokeOnClose"]
              },
              {
                target: "#color-picker-focused",
                actions: ["invokeOnClose"]
              }
            ],
            "AREA.POINTER_DOWN": {
              target: "dragging",
              actions: ["setActiveChannel", "setAreaColorFromPoint", "focusAreaThumb"]
            },
            "AREA.FOCUS": {
              actions: ["setActiveChannel"]
            },
            "CHANNEL_SLIDER.POINTER_DOWN": {
              target: "dragging",
              actions: ["setActiveChannel", "setChannelColorFromPoint", "focusChannelThumb"]
            },
            "CHANNEL_SLIDER.FOCUS": {
              actions: ["setActiveChannel"]
            },
            "AREA.ARROW_LEFT": {
              actions: ["decrementAreaXChannel"]
            },
            "AREA.ARROW_RIGHT": {
              actions: ["incrementAreaXChannel"]
            },
            "AREA.ARROW_UP": {
              actions: ["incrementAreaYChannel"]
            },
            "AREA.ARROW_DOWN": {
              actions: ["decrementAreaYChannel"]
            },
            "AREA.PAGE_UP": {
              actions: ["incrementAreaXChannel"]
            },
            "AREA.PAGE_DOWN": {
              actions: ["decrementAreaXChannel"]
            },
            "CHANNEL_SLIDER.ARROW_LEFT": {
              actions: ["decrementChannel"]
            },
            "CHANNEL_SLIDER.ARROW_RIGHT": {
              actions: ["incrementChannel"]
            },
            "CHANNEL_SLIDER.ARROW_UP": {
              actions: ["incrementChannel"]
            },
            "CHANNEL_SLIDER.ARROW_DOWN": {
              actions: ["decrementChannel"]
            },
            "CHANNEL_SLIDER.PAGE_UP": {
              actions: ["incrementChannel"]
            },
            "CHANNEL_SLIDER.PAGE_DOWN": {
              actions: ["decrementChannel"]
            },
            "CHANNEL_SLIDER.HOME": {
              actions: ["setChannelToMin"]
            },
            "CHANNEL_SLIDER.END": {
              actions: ["setChannelToMax"]
            },
            "CHANNEL_INPUT.BLUR": {
              actions: ["setChannelColorFromInput"]
            },
            "SWATCH_TRIGGER.CLICK": [
              {
                guard: pa("isOpenControlled", "closeOnSelect"),
                actions: ["setValue", "invokeOnClose"]
              },
              {
                guard: "closeOnSelect",
                target: "focused",
                actions: ["setValue", "invokeOnClose", "setReturnFocus"]
              },
              {
                actions: ["setValue"]
              }
            ]
          }
        },
        dragging: {
          tags: ["dragging"],
          exit: ["clearActiveChannel"],
          effects: ["trackPointerMove", "disableTextSelection"],
          on: {
            "AREA.POINTER_MOVE": {
              actions: ["setAreaColorFromPoint", "focusAreaThumb"]
            },
            "AREA.POINTER_UP": {
              target: "idle",
              actions: ["invokeOnChangeEnd"]
            },
            "CHANNEL_SLIDER.POINTER_MOVE": {
              actions: ["setChannelColorFromPoint", "focusChannelThumb"]
            },
            "CHANNEL_SLIDER.POINTER_UP": {
              target: "idle",
              actions: ["invokeOnChangeEnd"]
            }
          }
        }
      }
    }
  },
  implementations: {
    guards: {
      closeOnSelect: ({ prop: e }) => !!e("closeOnSelect"),
      isOpenControlled: ({ prop: e }) => e("open") != null || !!e("inline"),
      shouldRestoreFocus: ({ context: e }) => !!e.get("restoreFocus")
    },
    effects: {
      trackPositioning({ context: e, prop: t, scope: a }) {
        if (t("inline")) return;
        e.get("currentPlacement") || e.set("currentPlacement", t("positioning")?.placement);
        const r = ne(a);
        return bt(r, () => ta(a), {
          ...t("positioning"),
          defer: !0,
          onComplete(s) {
            e.set("currentPlacement", s.placement);
          }
        });
      },
      trackDismissableElement({ context: e, scope: t, prop: a, send: r }) {
        return a("inline") ? void 0 : kt(() => Z(t), {
          type: "popover",
          exclude: ne(t),
          defer: !0,
          onInteractOutside(s) {
            a("onInteractOutside")?.(s), !s.defaultPrevented && e.set("restoreFocus", !(s.detail.focusable || s.detail.contextmenu));
          },
          onPointerDownOutside: a("onPointerDownOutside"),
          onFocusOutside: a("onFocusOutside"),
          onDismiss() {
            r({ type: "INTERACT_OUTSIDE" });
          }
        });
      },
      trackFormControl({ context: e, scope: t, send: a }) {
        const r = we(t);
        return Et(r, {
          onFieldsetDisabledChange(n) {
            e.set("fieldsetDisabled", n);
          },
          onFormReset() {
            a({ type: "VALUE.SET", value: e.initial("value"), src: "form.reset" });
          }
        });
      },
      trackPointerMove({ context: e, scope: t, event: a, send: r }) {
        return At(t.getDoc(), {
          onPointerMove({ point: n }) {
            const s = e.get("activeId") === "area" ? "AREA.POINTER_MOVE" : "CHANNEL_SLIDER.POINTER_MOVE";
            r({ type: s, point: n, format: a.format, orientation: e.get("activeOrientation") ?? void 0 });
          },
          onPointerUp() {
            const n = e.get("activeId") === "area" ? "AREA.POINTER_UP" : "CHANNEL_SLIDER.POINTER_UP";
            r({ type: n });
          }
        });
      },
      disableTextSelection({ scope: e }) {
        return yt({
          doc: e.getDoc(),
          target: Z(e)
        });
      }
    },
    actions: {
      openEyeDropper({ scope: e, context: t, prop: a }) {
        const r = e.getWin();
        if (!("EyeDropper" in r)) return;
        new r.EyeDropper().open().then(({ sRGBHex: i }) => {
          const l = t.get("value").getFormat(), c = F(i).toFormat(l);
          return t.set("value", c), c;
        }).then((i) => {
          a("onValueChangeEnd")?.({
            value: i,
            valueAsString: i.toString(t.get("format"))
          });
        }).catch(() => {
        });
      },
      setActiveChannel({ context: e, event: t }) {
        e.set("activeId", t.id), t.channel && e.set("activeChannel", t.channel), t.orientation && e.set("activeOrientation", t.orientation);
      },
      clearActiveChannel({ context: e }) {
        e.set("activeChannel", null), e.set("activeId", null), e.set("activeOrientation", null);
      },
      setAreaColorFromPoint({ context: e, event: t, computed: a, scope: r, prop: n }) {
        const s = t.format ? e.get("value").toFormat(t.format) : a("areaValue"), { xChannel: i, yChannel: l } = t.channel || e.get("activeChannel"), c = ea(r, t.point, n("dir"));
        if (!c) return;
        const f = s.getChannelPercentValue(i, c.x), d = s.getChannelPercentValue(l, 1 - c.y), S = s.withChannelValue(i, f).withChannelValue(l, d);
        e.set("value", S);
      },
      setChannelColorFromPoint({ context: e, event: t, computed: a, scope: r, prop: n }) {
        const s = t.channel || e.get("activeId"), i = t.format ? e.get("value").toFormat(t.format) : a("areaValue"), l = ra(r, t.point, s, n("dir"));
        if (!l) return;
        const f = (t.orientation || e.get("activeOrientation") || "horizontal") === "horizontal" ? l.x : l.y, d = i.getChannelPercentValue(s, f), S = i.withChannelValue(s, d);
        e.set("value", S);
      },
      setValue({ context: e, event: t }) {
        const a = e.get("format");
        e.set("value", t.value.toFormat(a));
      },
      setFormat({ context: e, event: t }) {
        e.set("format", t.format);
      },
      dispatchChangeEvent({ scope: e, computed: t }) {
        St(we(e), { value: t("valueAsString") });
      },
      syncInputElements({ context: e, scope: t }) {
        Ne(t, e.get("value"));
      },
      invokeOnChangeEnd({ context: e, prop: t, computed: a }) {
        t("onValueChangeEnd")?.({
          value: e.get("value"),
          valueAsString: a("valueAsString")
        });
      },
      setChannelColorFromInput({ context: e, event: t, scope: a, prop: r }) {
        const { channel: n, isTextField: s, value: i } = t, l = e.get("value").getChannelValue("alpha");
        let c;
        if (n === "alpha") {
          let f = parseFloat(i);
          f = Number.isNaN(f) ? l : f, c = e.get("value").withChannelValue("alpha", f);
        } else if (s)
          c = et(
            () => {
              const f = n === "hex" ? fa(i) : i;
              return z(f).withChannelValue("alpha", l);
            },
            () => e.get("value")
          );
        else {
          const f = e.get("value").toFormat(e.get("format")), d = Number.isNaN(i) ? f.getChannelValue(n) : i;
          c = f.withChannelValue(n, d);
        }
        Ne(a, e.get("value"), c), e.set("value", c), r("onValueChangeEnd")?.({
          value: c,
          valueAsString: c.toString(e.get("format"))
        });
      },
      incrementChannel({ context: e, event: t }) {
        const a = e.get("value").incrementChannel(t.channel, t.step);
        e.set("value", a);
      },
      decrementChannel({ context: e, event: t }) {
        const a = e.get("value").decrementChannel(t.channel, t.step);
        e.set("value", a);
      },
      incrementAreaXChannel({ context: e, event: t, computed: a }) {
        const { xChannel: r } = t.channel, n = a("areaValue").incrementChannel(r, t.step);
        e.set("value", n);
      },
      decrementAreaXChannel({ context: e, event: t, computed: a }) {
        const { xChannel: r } = t.channel, n = a("areaValue").decrementChannel(r, t.step);
        e.set("value", n);
      },
      incrementAreaYChannel({ context: e, event: t, computed: a }) {
        const { yChannel: r } = t.channel, n = a("areaValue").incrementChannel(r, t.step);
        e.set("value", n);
      },
      decrementAreaYChannel({ context: e, event: t, computed: a }) {
        const { yChannel: r } = t.channel, n = a("areaValue").decrementChannel(r, t.step);
        e.set("value", n);
      },
      setChannelToMax({ context: e, event: t }) {
        const a = e.get("value"), r = a.getChannelRange(t.channel), n = a.withChannelValue(t.channel, r.maxValue);
        e.set("value", n);
      },
      setChannelToMin({ context: e, event: t }) {
        const a = e.get("value"), r = a.getChannelRange(t.channel), n = a.withChannelValue(t.channel, r.minValue);
        e.set("value", n);
      },
      focusAreaThumb({ scope: e }) {
        H(() => {
          Yt(e)?.focus({ preventScroll: !0 });
        });
      },
      focusChannelThumb({ event: e, scope: t }) {
        H(() => {
          Zt(t, e.channel)?.focus({ preventScroll: !0 });
        });
      },
      setInitialFocus({ prop: e, scope: t }) {
        e("openAutoFocus") && H(() => {
          Rt({
            root: Z(t),
            getInitialEl: e("initialFocusEl")
          })?.focus({ preventScroll: !0 });
        });
      },
      setReturnFocus({ scope: e }) {
        H(() => {
          ne(e)?.focus({ preventScroll: !0 });
        });
      },
      syncFormatSelectElement({ context: e, scope: t }) {
        ba(t, e.get("format"));
      },
      syncValueWithFormat({ context: e }) {
        const t = e.get("value"), a = t.toFormat(e.get("format"));
        a.isEqual(t) || e.set("value", a);
      },
      invokeOnOpen({ prop: e, context: t }) {
        e("inline") || e("onOpenChange")?.({ open: !0, value: t.get("value") });
      },
      invokeOnClose({ prop: e, context: t }) {
        e("inline") || e("onOpenChange")?.({ open: !1, value: t.get("value") });
      },
      toggleVisibility({ prop: e, event: t, send: a }) {
        a({ type: e("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE", previousEvent: t });
      }
    }
  }
});
function Ne(e, t, a) {
  const r = na(e);
  H(() => {
    r.forEach((n) => {
      const s = n.dataset.channel;
      Le(n, ie(a || t, s));
    });
  });
}
function ba(e, t) {
  const a = Qt(e);
  a && H(() => Le(a, t));
}
const E = Je.color_picker, w = Ye("ColorPicker"), va = { channel: { type: String, required: !0 } }, Ve = (e) => {
  try {
    return z(e);
  } catch {
    return z("#000000");
  }
}, Sa = V("ColorPicker", "div", {
  recipe: E.root,
  props: {
    id: String,
    name: String,
    modelValue: String,
    defaultValue: { type: String, default: "#000000" },
    format: { type: String, default: "rgba" },
    disabled: Boolean,
    ...at
  },
  emits: { "update:modelValue": (e) => !0, "update:open": (e) => !0 },
  setup(e, { emit: t }) {
    const a = re(() => e.format === "hsla" ? "hsla" : "hsba"), r = (l) => l.toFormat(a.value), n = st(r(Ve(e.modelValue ?? e.defaultValue))), s = re(() => n.value.toString(e.format));
    ot(() => e.modelValue, (l) => {
      l !== void 0 && l !== s.value && (n.value = r(Ve(l)));
    });
    const { api: i } = rt(Ca, ua, () => ({
      id: e.id,
      value: n.value,
      format: a.value,
      disabled: e.disabled,
      onValueChange: ({ value: l }) => {
        const c = s.value;
        n.value = r(l), s.value !== c && t("update:modelValue", s.value);
      },
      onOpenChange: ({ open: l }) => t("update:open", l)
    }));
    return w.provide({ api: i, text: s, portal: re(() => e.portal) }), (l) => ({
      attrs: i.value.getRootProps(),
      children: [l(), e.name && L("input", { type: "hidden", name: e.name, value: s.value, disabled: e.disabled })]
    });
  }
}), Ea = V("ColorPickerLabel", "label", {
  recipe: E.label,
  setup() {
    const { api: e } = w.use();
    return () => ({ attrs: e.value.getLabelProps() });
  }
}), ya = V("ColorPickerControl", "div", {
  recipe: E.control,
  setup() {
    const { api: e } = w.use();
    return () => ({ attrs: e.value.getControlProps() });
  }
}), Aa = V("ColorPickerTrigger", "button", {
  recipe: E.trigger,
  setup() {
    const { api: e, text: t } = w.use();
    return () => {
      const a = e.value.getTriggerProps();
      return { attrs: { ...a, "aria-label": `select color. current color is ${t.value}`, "aria-labelledby": `${a["aria-labelledby"]} ${a.id}` } };
    };
  }
}), ka = V("ColorPickerValueSwatch", "span", {
  recipe: E.value_swatch,
  setup() {
    const { text: e } = w.use();
    return () => ({ attrs: { "aria-hidden": "true", style: { background: e.value } } });
  }
}), Ra = V("ColorPickerValueText", "span", {
  recipe: E.value_text,
  setup() {
    const { api: e, text: t } = w.use();
    return () => ({ attrs: e.value.getValueTextProps(), children: t.value });
  }
}), Pa = Ze("ColorPickerContent", E.content, E.positioner, w.use), wa = V("ColorPickerArea", "div", {
  recipe: E.area,
  setup() {
    const { api: e } = w.use();
    return () => ({
      attrs: e.value.getAreaProps(),
      children: [
        L("div", x(e.value.getAreaBackgroundProps(), { class: E.area_background.base })),
        // Zag already centers it with an inline transform.
        L("div", x(e.value.getAreaThumbProps(), { class: Te(E.area_thumb.base, "translate-none") }))
      ]
    });
  }
}), Ia = V("ColorPickerChannelSlider", "div", {
  recipe: E.channel_slider,
  props: va,
  setup(e) {
    const { api: t } = w.use();
    return () => ({
      attrs: t.value.getChannelSliderProps(e),
      children: [
        // Zag sets position: relative inline, which cancels inset-0.
        L("div", x(t.value.getChannelSliderTrackProps(e), { class: Te(E.slider_track.base, "h-full w-full") })),
        L("div", x(t.value.getChannelSliderThumbProps(e), { class: E.slider_thumb.base }))
      ]
    });
  }
}), Oa = V("ColorPickerChannelInput", "input", {
  recipe: E.channel_input,
  props: { channel: { type: String, default: "hex" } },
  setup(e) {
    const { api: t } = w.use(), a = nt();
    return () => ({ attrs: a(t.value.getChannelInputProps(e)) });
  }
}), Na = V("ColorPickerSwatchGroup", "div", {
  recipe: E.swatch_group,
  setup() {
    const { api: e } = w.use();
    return () => ({ attrs: e.value.getSwatchGroupProps() });
  }
}), Va = V("ColorPickerSwatch", "button", {
  recipe: E.swatch,
  props: { value: { type: String, required: !0 } },
  setup(e) {
    const { api: t } = w.use();
    return () => ({
      attrs: t.value.getSwatchTriggerProps(e),
      children: [
        L("div", x(t.value.getSwatchProps(e), { class: "h-full w-full rounded" })),
        L("div", x(t.value.getSwatchIndicatorProps(e), { class: E.swatch_indicator.base }), "✓")
      ]
    });
  }
}), Ka = /* @__PURE__ */ lt({
  __name: "basic",
  setup(e) {
    const t = ut("#0ea5e9");
    return (a, r) => (Se(), it(P(Sa), {
      modelValue: t.value,
      "onUpdate:modelValue": r[0] || (r[0] = (n) => t.value = n),
      name: "color"
    }, {
      default: D(() => [
        N(P(Ea), null, {
          default: D(() => [...r[1] || (r[1] = [
            ct("Accent color", -1)
          ])]),
          _: 1
        }),
        N(P(ya), null, {
          default: D(() => [
            N(P(Aa), null, {
              default: D(() => [
                N(P(ka)),
                N(P(Ra))
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        N(P(Pa), null, {
          default: D(() => [
            N(P(wa)),
            N(P(Ia), { channel: "hue" }),
            N(P(Oa), {
              channel: "hex",
              "aria-label": "Hex"
            }),
            N(P(Na), null, {
              default: D(() => [
                (Se(), ht(dt, null, gt(["#0ea5e9", "#f97316", "#22c55e"], (n) => N(P(Va), {
                  key: n,
                  value: n
                }, null, 8, ["value"])), 64))
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  Ka as default
};
