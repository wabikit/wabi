import { p as zt, r as jn, m as O } from "./part-DqKFxthf.js";
import { g as Kn, a as qn, c as Jn } from "./icons-DIFxA6mq.js";
import { u as Qn, v as Xn } from "./overlay-myq9mmi2.js";
import { c as zn, O as Ye, S as ea, d as g, a as R, g as ta, T as kt, J as na, f as aa, x as ra, E as oa, F as sa, o as ia } from "./zag-BR2RhAVd.js";
import { h as w } from "./mount-DuN3lKsc.js";
import { c as la } from "./index-CLnWhsKP.js";
import { g as ca, a as ua, b as da } from "./get-styles-BMao7x-G.js";
import { q as fa, a as ga } from "./query-Z7RvwDG0.js";
import { m as ha } from "./memo-F1euGLOf.js";
import { c as va, i as ze } from "./number-Dc8z7wwU.js";
import { s as Me } from "./form-DwJ_ZKkE.js";
import { r as ue } from "./raf-BdJpLtVt.js";
import { r as ma, d as ya } from "./text-selection-BZVPiqI_.js";
import { t as pa } from "./dismissable-layer-DkVTjOly.js";
function et(e, t) {
  return e - t * Math.floor(e / t);
}
const en = 1721426;
function Pe(e, t, n, a) {
  t = mt(e, t);
  let r = t - 1, o = -2;
  return n <= 2 ? o = 0 : He(t) && (o = -1), en - 1 + 365 * r + Math.floor(r / 4) - Math.floor(r / 100) + Math.floor(r / 400) + Math.floor((367 * n - 362) / 12 + o + a);
}
function He(e) {
  return e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0);
}
function mt(e, t) {
  return e === "BC" ? 1 - t : t;
}
function ba(e) {
  let t = "AD";
  return e <= 0 && (t = "BC", e = 1 - e), [
    t,
    e
  ];
}
const $a = {
  standard: [
    31,
    28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31
  ],
  leapyear: [
    31,
    29,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31
  ]
};
class ge {
  fromJulianDay(t) {
    let n = t, a = n - en, r = Math.floor(a / 146097), o = et(a, 146097), s = Math.floor(o / 36524), c = et(o, 36524), f = Math.floor(c / 1461), h = et(c, 1461), v = Math.floor(h / 365), y = r * 400 + s * 100 + f * 4 + v + (s !== 4 && v !== 4 ? 1 : 0), [D, m] = ba(y), p = n - Pe(D, m, 1, 1), P = 2;
    n < Pe(D, m, 3, 1) ? P = 0 : He(m) && (P = 1);
    let ne = Math.floor(((p + P) * 12 + 373) / 367), ie = n - Pe(D, m, ne, 1) + 1;
    return new _(D, m, ne, ie);
  }
  toJulianDay(t) {
    return Pe(t.era, t.year, t.month, t.day);
  }
  getDaysInMonth(t) {
    return $a[He(t.year) ? "leapyear" : "standard"][t.month - 1];
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getMonthsInYear(t) {
    return 12;
  }
  getDaysInYear(t) {
    return He(t.year) ? 366 : 365;
  }
  getMaximumMonthsInYear() {
    return 12;
  }
  getMaximumDaysInMonth() {
    return 31;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getYearsInEra(t) {
    return 9999;
  }
  getEras() {
    return [
      "BC",
      "AD"
    ];
  }
  isInverseEra(t) {
    return t.era === "BC";
  }
  balanceDate(t) {
    t.year <= 0 && (t.era = t.era === "BC" ? "AD" : "BC", t.year = 1 - t.year);
  }
  constructor() {
    this.identifier = "gregory";
  }
}
const Sa = {
  "001": 1,
  AD: 1,
  AE: 6,
  AF: 6,
  AI: 1,
  AL: 1,
  AM: 1,
  AN: 1,
  AR: 1,
  AT: 1,
  AU: 1,
  AX: 1,
  AZ: 1,
  BA: 1,
  BE: 1,
  BG: 1,
  BH: 6,
  BM: 1,
  BN: 1,
  BY: 1,
  CH: 1,
  CL: 1,
  CM: 1,
  CN: 1,
  CR: 1,
  CY: 1,
  CZ: 1,
  DE: 1,
  DJ: 6,
  DK: 1,
  DZ: 6,
  EC: 1,
  EE: 1,
  EG: 6,
  ES: 1,
  FI: 1,
  FJ: 1,
  FO: 1,
  FR: 1,
  GB: 1,
  GE: 1,
  GF: 1,
  GP: 1,
  GR: 1,
  HR: 1,
  HU: 1,
  IE: 1,
  IQ: 6,
  IR: 6,
  IS: 1,
  IT: 1,
  JO: 6,
  KG: 1,
  KW: 6,
  KZ: 1,
  LB: 1,
  LI: 1,
  LK: 1,
  LT: 1,
  LU: 1,
  LV: 1,
  LY: 6,
  MC: 1,
  MD: 1,
  ME: 1,
  MK: 1,
  MN: 1,
  MQ: 1,
  MV: 5,
  MY: 1,
  NL: 1,
  NO: 1,
  NZ: 1,
  OM: 6,
  PL: 1,
  QA: 6,
  RE: 1,
  RO: 1,
  RS: 1,
  RU: 1,
  SD: 6,
  SE: 1,
  SI: 1,
  SK: 1,
  SM: 1,
  SY: 6,
  TJ: 1,
  TM: 1,
  TR: 1,
  UA: 1,
  UY: 1,
  UZ: 1,
  VA: 1,
  VN: 1,
  XK: 1
};
function L(e, t) {
  return t = E(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function Da(e, t) {
  return t = E(t, e.calendar), e = j(e), t = j(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
function wa(e, t) {
  return t = E(t, e.calendar), e = Se(e), t = Se(t), e.era === t.era && e.year === t.year;
}
function Ta(e, t) {
  return Ge(e.calendar, t.calendar) && L(e, t);
}
function me(e, t) {
  return Ge(e.calendar, t.calendar) && Da(e, t);
}
function ye(e, t) {
  return Ge(e.calendar, t.calendar) && wa(e, t);
}
function Ge(e, t) {
  return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function Va(e, t) {
  return L(e, Ze(t));
}
const Ea = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
};
function tn(e, t, n) {
  let a = e.calendar.toJulianDay(e), r = n ? Ea[n] : xa(t), o = Math.ceil(a + 1 - r) % 7;
  return o < 0 && (o += 7), o;
}
function nn(e) {
  return K(Date.now(), e);
}
function Ze(e) {
  return re(nn(e));
}
function an(e, t) {
  return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function Ia(e, t) {
  return At(e) - At(t);
}
function At(e) {
  return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
let tt = null, Ca = !1;
function yt() {
  return tt == null && (tt = new Intl.DateTimeFormat().resolvedOptions().timeZone), tt;
}
function rn() {
  return Ca;
}
function j(e) {
  return e.subtract({
    days: e.day - 1
  });
}
function ct(e) {
  return e.add({
    days: e.calendar.getDaysInMonth(e) - e.day
  });
}
function Se(e) {
  return j(e.subtract({
    months: e.month - 1
  }));
}
function Ra(e) {
  return ct(e.add({
    months: e.calendar.getMonthsInYear(e) - e.month
  }));
}
function te(e, t, n) {
  let a = tn(e, t, n);
  return e.subtract({
    days: a
  });
}
function Lt(e, t, n) {
  return te(e, t, n).add({
    days: 6
  });
}
const Nt = /* @__PURE__ */ new Map(), nt = /* @__PURE__ */ new Map();
function on(e) {
  if (Intl.Locale) {
    let n = Nt.get(e);
    return n || (n = new Intl.Locale(e).maximize().region, n && Nt.set(e, n)), n;
  }
  let t = e.split("-")[1];
  return t === "u" ? void 0 : t;
}
function xa(e) {
  let t = nt.get(e);
  if (!t) {
    if (Intl.Locale) {
      let a = new Intl.Locale(e);
      if ("getWeekInfo" in a && (t = a.getWeekInfo(), t))
        return nt.set(e, t), t.firstDay;
    }
    let n = on(e);
    if (e.includes("-fw-")) {
      let a = e.split("-fw-")[1].split("-")[0];
      a === "mon" ? t = {
        firstDay: 1
      } : a === "tue" ? t = {
        firstDay: 2
      } : a === "wed" ? t = {
        firstDay: 3
      } : a === "thu" ? t = {
        firstDay: 4
      } : a === "fri" ? t = {
        firstDay: 5
      } : a === "sat" ? t = {
        firstDay: 6
      } : t = {
        firstDay: 0
      };
    } else e.includes("-ca-iso8601") ? t = {
      firstDay: 1
    } : t = {
      firstDay: n && Sa[n] || 0
    };
    nt.set(e, t);
  }
  return t.firstDay;
}
function Ma(e, t, n) {
  let a = e.calendar.getDaysInMonth(e);
  return Math.ceil((tn(j(e), t, n) + a) / 7);
}
function sn(e, t) {
  return e && t ? e.compare(t) <= 0 ? e : t : e || t;
}
function ln(e, t) {
  return e && t ? e.compare(t) >= 0 ? e : t : e || t;
}
const Pa = {
  AF: [
    4,
    5
  ],
  AE: [
    5,
    6
  ],
  BH: [
    5,
    6
  ],
  DZ: [
    5,
    6
  ],
  EG: [
    5,
    6
  ],
  IL: [
    5,
    6
  ],
  IQ: [
    5,
    6
  ],
  IR: [
    5,
    5
  ],
  JO: [
    5,
    6
  ],
  KW: [
    5,
    6
  ],
  LY: [
    5,
    6
  ],
  OM: [
    5,
    6
  ],
  QA: [
    5,
    6
  ],
  SA: [
    5,
    6
  ],
  SD: [
    5,
    6
  ],
  SY: [
    5,
    6
  ],
  YE: [
    5,
    6
  ]
};
function Oa(e, t) {
  let n = e.calendar.toJulianDay(e), a = Math.ceil(n + 1) % 7;
  a < 0 && (a += 7);
  let r = on(t), [o, s] = Pa[r] || [
    6,
    0
  ];
  return a === o || a === s;
}
function he(e) {
  e = E(e, new ge());
  let t = mt(e.era, e.year);
  return cn(t, e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function cn(e, t, n, a, r, o, s) {
  let c = /* @__PURE__ */ new Date();
  return c.setUTCHours(a, r, o, s), c.setUTCFullYear(e, t - 1, n), c.getTime();
}
function ut(e, t) {
  if (t === "UTC") return 0;
  if (e > 0 && t === yt() && !rn()) return new Date(e).getTimezoneOffset() * -6e4;
  let { year: n, month: a, day: r, hour: o, minute: s, second: c } = un(e, t);
  return cn(n, a, r, o, s, c, 0) - Math.floor(e / 1e3) * 1e3;
}
const Ft = /* @__PURE__ */ new Map();
function un(e, t) {
  let n = Ft.get(t);
  n || (n = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    hour12: !1,
    era: "short",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), Ft.set(t, n));
  let a = n.formatToParts(new Date(e)), r = {};
  for (let o of a) o.type !== "literal" && (r[o.type] = o.value);
  return {
    // Firefox returns B instead of BC... https://bugzilla.mozilla.org/show_bug.cgi?id=1752253
    year: r.era === "BC" || r.era === "B" ? -r.year + 1 : +r.year,
    month: +r.month,
    day: +r.day,
    hour: r.hour === "24" ? 0 : +r.hour,
    minute: +r.minute,
    second: +r.second
  };
}
const Yt = 864e5;
function ka(e, t, n, a) {
  return (n === a ? [
    n
  ] : [
    n,
    a
  ]).filter((o) => Aa(e, t, o));
}
function Aa(e, t, n) {
  let a = un(n, t);
  return e.year === a.year && e.month === a.month && e.day === a.day && e.hour === a.hour && e.minute === a.minute && e.second === a.second;
}
function Z(e, t, n = "compatible") {
  let a = B(e);
  if (t === "UTC") return he(a);
  if (t === yt() && n === "compatible" && !rn()) {
    a = E(a, new ge());
    let f = /* @__PURE__ */ new Date(), h = mt(a.era, a.year);
    return f.setFullYear(h, a.month - 1, a.day), f.setHours(a.hour, a.minute, a.second, a.millisecond), f.getTime();
  }
  let r = he(a), o = ut(r - Yt, t), s = ut(r + Yt, t), c = ka(a, t, r - o, r - s);
  if (c.length === 1) return c[0];
  if (c.length > 1) switch (n) {
    // 'compatible' means 'earlier' for "fall back" transitions
    case "compatible":
    case "earlier":
      return c[0];
    case "later":
      return c[c.length - 1];
    case "reject":
      throw new RangeError("Multiple possible absolute times found");
  }
  switch (n) {
    case "earlier":
      return Math.min(r - o, r - s);
    // 'compatible' means 'later' for "spring forward" transitions
    case "compatible":
    case "later":
      return Math.max(r - o, r - s);
    case "reject":
      throw new RangeError("No such absolute time found");
  }
}
function dn(e, t, n = "compatible") {
  return new Date(Z(e, t, n));
}
function K(e, t) {
  let n = ut(e, t), a = new Date(e + n), r = a.getUTCFullYear(), o = a.getUTCMonth() + 1, s = a.getUTCDate(), c = a.getUTCHours(), f = a.getUTCMinutes(), h = a.getUTCSeconds(), v = a.getUTCMilliseconds();
  return new De(r < 1 ? "BC" : "AD", r < 1 ? -r + 1 : r, o, s, t, n, c, f, h, v);
}
function re(e) {
  return new _(e.calendar, e.era, e.year, e.month, e.day);
}
function B(e, t) {
  let n = 0, a = 0, r = 0, o = 0;
  if ("timeZone" in e) ({ hour: n, minute: a, second: r, millisecond: o } = e);
  else if ("hour" in e && !t) return e;
  return t && ({ hour: n, minute: a, second: r, millisecond: o } = t), new _e(e.calendar, e.era, e.year, e.month, e.day, n, a, r, o);
}
function E(e, t) {
  if (Ge(e.calendar, t)) return e;
  let n = t.fromJulianDay(e.calendar.toJulianDay(e)), a = e.copy();
  return a.calendar = t, a.era = n.era, a.year = n.year, a.month = n.month, a.day = n.day, oe(a), a;
}
function fn(e, t, n) {
  if (e instanceof De)
    return e.timeZone === t ? e : Na(e, t);
  let a = Z(e, t, n);
  return K(a, t);
}
function La(e) {
  let t = he(e) - e.offset;
  return new Date(t);
}
function Na(e, t) {
  let n = he(e) - e.offset;
  return E(K(n, t), e.calendar);
}
const pe = 36e5;
function je(e, t) {
  let n = e.copy(), a = "hour" in n ? Ba(n, t) : 0;
  dt(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, ft(n), gn(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += a, Fa(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
  let r = n.calendar.getYearsInEra(n);
  if (n.year > r) {
    let s = n.calendar.isInverseEra?.(n);
    n.year = r, n.month = s ? 1 : n.calendar.getMonthsInYear(n), n.day = s ? 1 : n.calendar.getDaysInMonth(n);
  }
  n.month < 1 && (n.month = 1, n.day = 1);
  let o = n.calendar.getMonthsInYear(n);
  return n.month > o && (n.month = o, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function dt(e, t) {
  e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function ft(e) {
  for (; e.month < 1; )
    dt(e, -1), e.month += e.calendar.getMonthsInYear(e);
  let t = 0;
  for (; e.month > (t = e.calendar.getMonthsInYear(e)); )
    e.month -= t, dt(e, 1);
}
function Fa(e) {
  for (; e.day < 1; )
    e.month--, ft(e), e.day += e.calendar.getDaysInMonth(e);
  for (; e.day > e.calendar.getDaysInMonth(e); )
    e.day -= e.calendar.getDaysInMonth(e), e.month++, ft(e);
}
function gn(e) {
  e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function oe(e) {
  e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), gn(e);
}
function hn(e) {
  let t = {};
  for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
  return t;
}
function vn(e, t) {
  return je(e, hn(t));
}
function pt(e, t) {
  let n = e.copy();
  return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), oe(n), n;
}
function We(e, t) {
  let n = e.copy();
  return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), Ha(n), n;
}
function Ya(e) {
  e.second += Math.floor(e.millisecond / 1e3), e.millisecond = Oe(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = Oe(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = Oe(e.minute, 60);
  let t = Math.floor(e.hour / 24);
  return e.hour = Oe(e.hour, 24), t;
}
function Ha(e) {
  e.millisecond = Math.max(0, Math.min(e.millisecond, 1e3)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function Oe(e, t) {
  let n = e % t;
  return n < 0 && (n += t), n;
}
function Ba(e, t) {
  return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, Ya(e);
}
function bt(e, t, n, a) {
  let r = e.copy();
  switch (t) {
    case "era": {
      let o = e.calendar.getEras(), s = o.indexOf(e.era);
      if (s < 0) throw new Error("Invalid era: " + e.era);
      s = q(s, n, 0, o.length - 1, a?.round), r.era = o[s], oe(r);
      break;
    }
    case "year":
      r.calendar.isInverseEra?.(r) && (n = -n), r.year = q(e.year, n, -1 / 0, 9999, a?.round), r.year === -1 / 0 && (r.year = 1), r.calendar.balanceYearMonth && r.calendar.balanceYearMonth(r, e);
      break;
    case "month":
      r.month = q(e.month, n, 1, e.calendar.getMonthsInYear(e), a?.round);
      break;
    case "day":
      r.day = q(e.day, n, 1, e.calendar.getDaysInMonth(e), a?.round);
      break;
    default:
      throw new Error("Unsupported field " + t);
  }
  return e.calendar.balanceDate && e.calendar.balanceDate(r), oe(r), r;
}
function mn(e, t, n, a) {
  let r = e.copy();
  switch (t) {
    case "hour": {
      let o = e.hour, s = 0, c = 23;
      if (a?.hourCycle === 12) {
        let f = o >= 12;
        s = f ? 12 : 0, c = f ? 23 : 11;
      }
      r.hour = q(o, n, s, c, a?.round);
      break;
    }
    case "minute":
      r.minute = q(e.minute, n, 0, 59, a?.round);
      break;
    case "second":
      r.second = q(e.second, n, 0, 59, a?.round);
      break;
    case "millisecond":
      r.millisecond = q(e.millisecond, n, 0, 999, a?.round);
      break;
    default:
      throw new Error("Unsupported field " + t);
  }
  return r;
}
function q(e, t, n, a, r = !1) {
  if (r) {
    e += Math.sign(t), e < n && (e = a);
    let o = Math.abs(t);
    t > 0 ? e = Math.ceil(e / o) * o : e = Math.floor(e / o) * o, e > a && (e = n);
  } else
    e += t, e < n ? e = a - (n - e - 1) : e > a && (e = n + (e - a - 1));
  return e;
}
function yn(e, t) {
  let n;
  if (t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0) {
    let r = je(B(e), {
      years: t.years,
      months: t.months,
      weeks: t.weeks,
      days: t.days
    });
    n = Z(r, e.timeZone);
  } else
    n = he(e) - e.offset;
  n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5;
  let a = K(n, e.timeZone);
  return E(a, e.calendar);
}
function Ua(e, t) {
  return yn(e, hn(t));
}
function Wa(e, t, n, a) {
  switch (t) {
    case "hour": {
      let r = 0, o = 23;
      if (a?.hourCycle === 12) {
        let p = e.hour >= 12;
        r = p ? 12 : 0, o = p ? 23 : 11;
      }
      let s = B(e), c = E(We(s, {
        hour: r
      }), new ge()), f = [
        Z(c, e.timeZone, "earlier"),
        Z(c, e.timeZone, "later")
      ].filter((p) => K(p, e.timeZone).day === c.day)[0], h = E(We(s, {
        hour: o
      }), new ge()), v = [
        Z(h, e.timeZone, "earlier"),
        Z(h, e.timeZone, "later")
      ].filter((p) => K(p, e.timeZone).day === h.day).pop(), y = he(e) - e.offset, D = Math.floor(y / pe), m = y % pe;
      return y = q(D, n, Math.floor(f / pe), Math.floor(v / pe), a?.round) * pe + m, E(K(y, e.timeZone), e.calendar);
    }
    case "minute":
    case "second":
    case "millisecond":
      return mn(e, t, n, a);
    case "era":
    case "year":
    case "month":
    case "day": {
      let r = bt(B(e), t, n, a), o = Z(r, e.timeZone);
      return E(K(o, e.timeZone), e.calendar);
    }
    default:
      throw new Error("Unsupported field " + t);
  }
}
function _a(e, t, n) {
  let a = B(e), r = We(pt(a, t), t);
  if (r.compare(a) === 0) return e;
  let o = Z(r, e.timeZone, n);
  return E(K(o, e.timeZone), e.calendar);
}
const Ga = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/, Za = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;
function gt(e) {
  let t = e.match(Ga);
  if (!t)
    throw Za.test(e) ? new Error(`Invalid ISO 8601 date string: ${e}. Use parseAbsolute() instead.`) : new Error("Invalid ISO 8601 date string: " + e);
  let n = new _(at(t[1], 0, 9999), at(t[2], 1, 12), 1);
  return n.day = at(t[3], 1, n.calendar.getDaysInMonth(n)), n;
}
function at(e, t, n) {
  let a = Number(e);
  if (a < t || a > n) throw new RangeError(`Value out of range: ${t} <= ${a} <= ${n}`);
  return a;
}
function ja(e) {
  return `${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function pn(e) {
  let t = E(e, new ge()), n;
  return t.era === "BC" ? n = t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : n = String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function bn(e) {
  return `${pn(e)}T${ja(e)}`;
}
function Ka(e) {
  let t = Math.sign(e) < 0 ? "-" : "+";
  e = Math.abs(e);
  let n = Math.floor(e / 36e5), a = Math.floor(e % 36e5 / 6e4), r = Math.floor(e % 36e5 % 6e4 / 1e3), o = `${t}${String(n).padStart(2, "0")}:${String(a).padStart(2, "0")}`;
  return r !== 0 && (o += `:${String(r).padStart(2, "0")}`), o;
}
function qa(e) {
  return `${bn(e)}${Ka(e.offset)}[${e.timeZone}]`;
}
function $t(e) {
  let t = typeof e[0] == "object" ? e.shift() : new ge(), n;
  if (typeof e[0] == "string") n = e.shift();
  else {
    let s = t.getEras();
    n = s[s.length - 1];
  }
  let a = e.shift(), r = e.shift(), o = e.shift();
  return [
    t,
    n,
    a,
    r,
    o
  ];
}
class _ {
  // This prevents TypeScript from allowing other types with the same fields to match.
  // i.e. a ZonedDateTime should not be be passable to a parameter that expects CalendarDate.
  // If that behavior is desired, use the AnyCalendarDate interface instead.
  // @ts-ignore
  #e;
  constructor(...t) {
    let [n, a, r, o, s] = $t(t);
    this.calendar = n, this.era = a, this.year = r, this.month = o, this.day = s, oe(this);
  }
  /** Returns a copy of this date. */
  copy() {
    return this.era ? new _(this.calendar, this.era, this.year, this.month, this.day) : new _(this.calendar, this.year, this.month, this.day);
  }
  /** Returns a new `CalendarDate` with the given duration added to it. */
  add(t) {
    return je(this, t);
  }
  /** Returns a new `CalendarDate` with the given duration subtracted from it. */
  subtract(t) {
    return vn(this, t);
  }
  /**
  * Returns a new `CalendarDate` with the given fields set to the provided values. Other fields
  * will be constrained accordingly.
  */
  set(t) {
    return pt(this, t);
  }
  /**
  * Returns a new `CalendarDate` with the given field adjusted by a specified amount.
  * When the resulting value reaches the limits of the field, it wraps around.
  */
  cycle(t, n, a) {
    return bt(this, t, n, a);
  }
  /**
  * Converts the date to a native JavaScript Date object, with the time set to midnight in the
  * given time zone.
  */
  toDate(t) {
    return dn(this, t);
  }
  /** Converts the date to an ISO 8601 formatted string. */
  toString() {
    return pn(this);
  }
  /**
  * Compares this date with another. A negative result indicates that this date is before the given
  * one, and a positive date indicates that it is after.
  */
  compare(t) {
    return an(this, t);
  }
}
class _e {
  // This prevents TypeScript from allowing other types with the same fields to match.
  // @ts-ignore
  #e;
  constructor(...t) {
    let [n, a, r, o, s] = $t(t);
    this.calendar = n, this.era = a, this.year = r, this.month = o, this.day = s, this.hour = t.shift() || 0, this.minute = t.shift() || 0, this.second = t.shift() || 0, this.millisecond = t.shift() || 0, oe(this);
  }
  /** Returns a copy of this date. */
  copy() {
    return this.era ? new _e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new _e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
  }
  /** Returns a new `CalendarDateTime` with the given duration added to it. */
  add(t) {
    return je(this, t);
  }
  /** Returns a new `CalendarDateTime` with the given duration subtracted from it. */
  subtract(t) {
    return vn(this, t);
  }
  /**
  * Returns a new `CalendarDateTime` with the given fields set to the provided values. Other fields
  * will be constrained accordingly.
  */
  set(t) {
    return pt(We(this, t), t);
  }
  /**
  * Returns a new `CalendarDateTime` with the given field adjusted by a specified amount.
  * When the resulting value reaches the limits of the field, it wraps around.
  */
  cycle(t, n, a) {
    switch (t) {
      case "era":
      case "year":
      case "month":
      case "day":
        return bt(this, t, n, a);
      default:
        return mn(this, t, n, a);
    }
  }
  /** Converts the date to a native JavaScript Date object in the given time zone. */
  toDate(t, n) {
    return dn(this, t, n);
  }
  /** Converts the date to an ISO 8601 formatted string. */
  toString() {
    return bn(this);
  }
  /**
  * Compares this date with another. A negative result indicates that this date is before the given
  * one, and a positive date indicates that it is after.
  */
  compare(t) {
    let n = an(this, t);
    return n === 0 ? Ia(this, B(t)) : n;
  }
}
class De {
  // This prevents TypeScript from allowing other types with the same fields to match.
  // @ts-ignore
  #e;
  constructor(...t) {
    let [n, a, r, o, s] = $t(t), c = t.shift(), f = t.shift();
    this.calendar = n, this.era = a, this.year = r, this.month = o, this.day = s, this.timeZone = c, this.offset = f, this.hour = t.shift() || 0, this.minute = t.shift() || 0, this.second = t.shift() || 0, this.millisecond = t.shift() || 0, oe(this);
  }
  /** Returns a copy of this date. */
  copy() {
    return this.era ? new De(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new De(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
  }
  /** Returns a new `ZonedDateTime` with the given duration added to it. */
  add(t) {
    return yn(this, t);
  }
  /** Returns a new `ZonedDateTime` with the given duration subtracted from it. */
  subtract(t) {
    return Ua(this, t);
  }
  /**
  * Returns a new `ZonedDateTime` with the given fields set to the provided values. Other fields
  * will be constrained accordingly.
  */
  set(t, n) {
    return _a(this, t, n);
  }
  /**
  * Returns a new `ZonedDateTime` with the given field adjusted by a specified amount.
  * When the resulting value reaches the limits of the field, it wraps around.
  */
  cycle(t, n, a) {
    return Wa(this, t, n, a);
  }
  /** Converts the date to a native JavaScript Date object. */
  toDate() {
    return La(this);
  }
  /**
  * Converts the date to an ISO 8601 formatted string, including the UTC offset and time zone
  * identifier.
  */
  toString() {
    return qa(this);
  }
  /** Converts the date to an ISO 8601 formatted string in UTC. */
  toAbsoluteString() {
    return this.toDate().toISOString();
  }
  /**
  * Compares this date with another. A negative result indicates that this date is before the given
  * one, and a positive date indicates that it is after.
  */
  compare(t) {
    return this.toDate().getTime() - fn(t, this.timeZone).toDate().getTime();
  }
}
let rt = /* @__PURE__ */ new Map();
class H {
  constructor(t, n = {}) {
    this.formatter = $n(t, n), this.options = n;
  }
  /**
  * Formats a date as a string according to the locale and format options passed to the
  * constructor.
  */
  format(t) {
    return this.formatter.format(t);
  }
  /** Formats a date to an array of parts such as separators, numbers, punctuation, and more. */
  formatToParts(t) {
    return this.formatter.formatToParts(t);
  }
  /** Formats a date range as a string. */
  formatRange(t, n) {
    if (typeof this.formatter.formatRange == "function")
      return this.formatter.formatRange(t, n);
    if (n < t) throw new RangeError("End date must be >= start date");
    return `${this.formatter.format(t)} – ${this.formatter.format(n)}`;
  }
  /** Formats a date range as an array of parts. */
  formatRangeToParts(t, n) {
    if (typeof this.formatter.formatRangeToParts == "function")
      return this.formatter.formatRangeToParts(t, n);
    if (n < t) throw new RangeError("End date must be >= start date");
    let a = this.formatter.formatToParts(t), r = this.formatter.formatToParts(n);
    return [
      ...a.map((o) => ({
        ...o,
        source: "startRange"
      })),
      {
        type: "literal",
        value: " – ",
        source: "shared"
      },
      ...r.map((o) => ({
        ...o,
        source: "endRange"
      }))
    ];
  }
  /** Returns the resolved formatting options based on the values passed to the constructor. */
  resolvedOptions() {
    let t = this.formatter.resolvedOptions();
    return Xa() && (this.resolvedHourCycle || (this.resolvedHourCycle = za(t.locale, this.options)), t.hourCycle = this.resolvedHourCycle, t.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), t.calendar === "ethiopic-amete-alem" && (t.calendar = "ethioaa"), t;
  }
}
const Ja = {
  true: {
    // Only Japanese uses the h11 style for 12 hour time. All others use h12.
    ja: "h11"
  },
  false: {}
};
function $n(e, t = {}) {
  if (typeof t.hour12 == "boolean" && Qa()) {
    t = {
      ...t
    };
    let r = Ja[String(t.hour12)][e.split("-")[0]], o = t.hour12 ? "h12" : "h23";
    t.hourCycle = r ?? o, delete t.hour12;
  }
  let n = e + (t ? Object.entries(t).sort((r, o) => r[0] < o[0] ? -1 : 1).join() : "");
  if (rt.has(n)) return rt.get(n);
  let a = new Intl.DateTimeFormat(e, t);
  return rt.set(n, a), a;
}
let ot = null;
function Qa() {
  return ot == null && (ot = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: !1
  }).format(new Date(2020, 2, 3, 0)) === "24"), ot;
}
let st = null;
function Xa() {
  return st == null && (st = new Intl.DateTimeFormat("fr", {
    hour: "numeric",
    hour12: !1
  }).resolvedOptions().hourCycle === "h12"), st;
}
function za(e, t) {
  if (!t.timeStyle && !t.hour) return;
  e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
  let n = $n(e, {
    ...t,
    timeZone: void 0
    // use local timezone
  }), a = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((o) => o.type === "hour").value, 10), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((o) => o.type === "hour").value, 10);
  if (a === 0 && r === 23) return "h23";
  if (a === 24 && r === 23) return "h24";
  if (a === 0 && r === 11) return "h11";
  if (a === 12 && r === 11) return "h12";
  throw new Error("Unexpected hour cycle result");
}
var er = zn("date-picker").parts(
  "clearTrigger",
  "content",
  "control",
  "input",
  "label",
  "monthSelect",
  "nextTrigger",
  "positioner",
  "presetTrigger",
  "prevTrigger",
  "rangeText",
  "root",
  "table",
  "tableBody",
  "tableCell",
  "tableCellTrigger",
  "tableHead",
  "tableHeader",
  "tableRow",
  "trigger",
  "view",
  "viewControl",
  "viewTrigger",
  "yearSelect"
), b = er.build();
function tr(e, t, n, a, r) {
  const o = {};
  for (let c in t) {
    const f = c, h = t[f];
    h != null && (o[f] = Math.floor(h / 2), o[f] > 0 && h % 2 === 0 && o[f]--);
  }
  const s = se(e, t, n).subtract(o);
  return we(e, s, t, n, a, r);
}
function se(e, t, n, a, r) {
  let o = e;
  return t.years ? o = Se(e) : t.months ? o = j(e) : t.weeks && (o = te(e, n)), we(e, o, t, n, a, r);
}
function St(e, t, n, a, r) {
  let o = { ...t };
  o.days ? o.days-- : o.weeks ? o.weeks-- : o.months ? o.months-- : o.years && o.years--;
  let s = se(e, t, n).subtract(o);
  return we(e, s, t, n, a, r);
}
function we(e, t, n, a, r, o) {
  return r && e.compare(r) >= 0 && (t = ln(t, se(re(r), n, a))), o && e.compare(o) <= 0 && (t = sn(t, St(re(o), n, a))), t;
}
function Y(e, t, n) {
  const a = re(e), r = t ? re(t) : void 0, o = n ? re(n) : void 0;
  let s = a;
  return r && (s = ln(s, r)), o && (s = sn(s, o)), s.compare(a) === 0 ? e : "hour" in e ? e.set({
    year: s.year,
    month: s.month,
    day: s.day
  }) : s;
}
function Ht(e, t, n, a, r, o) {
  switch (t) {
    case "start":
      return se(e, n, a, r, o);
    case "end":
      return St(e, n, a, r, o);
    default:
      return tr(e, n, a, r, o);
  }
}
function ee(e, t) {
  return e == null || t == null ? e === t : !("hour" in e) && !("hour" in t) ? L(e, t) : B(e).compare(B(t)) === 0;
}
function Bt(e, t, n, a, r) {
  return e ? t?.(e, n) ? !0 : W(e, a, r) : !1;
}
function W(e, t, n) {
  return t != null && e.compare(t) < 0 || n != null && e.compare(n) > 0;
}
function nr(e, t, n) {
  const a = e.subtract({ days: 1 });
  return L(a, e) || W(a, t, n);
}
function ar(e, t, n) {
  const a = e.add({ days: 1 });
  return L(a, e) || W(a, t, n);
}
function Dt(e) {
  let t = { ...e };
  for (let n in t) t[n] = 1;
  return t;
}
function Sn(e, t) {
  let n = { ...t };
  return n.days ? n.days-- : n.days = -1, e.add(n);
}
function Dn(e) {
  if (!e) return;
  const t = e.calendar.identifier;
  return t === "gregory" || t === "iso8601" ? e.era === "BC" ? "short" : void 0 : "short";
}
function wn(e, t, n) {
  const a = n ?? B(Ze(t));
  return new H(e, {
    weekday: "long",
    month: "long",
    year: "numeric",
    day: "numeric",
    era: Dn(a),
    calendar: a.calendar.identifier,
    timeZone: t
  });
}
function Ut(e, t, n) {
  const a = n ?? Ze(t);
  return new H(e, {
    month: "long",
    year: "numeric",
    era: Dn(a),
    calendar: a.calendar.identifier,
    timeZone: t
  });
}
function rr(e, t, n, a, r) {
  let o = n.formatRangeToParts(e.toDate(r), t.toDate(r)), s = -1;
  for (let h = 0; h < o.length; h++) {
    let v = o[h];
    if (v.source === "shared" && v.type === "literal")
      s = h;
    else if (v.source === "endRange")
      break;
  }
  let c = "", f = "";
  for (let h = 0; h < o.length; h++)
    h < s ? c += o[h].value : h > s && (f += o[h].value);
  return a(c, f);
}
function ke(e, t, n, a) {
  if (!e) return "";
  let r = e, o = t ?? e, s = wn(n, a);
  return L(r, o) ? s.format(r.toDate(a)) : rr(r, o, s, (c, f) => `${c} – ${f}`, a);
}
var or = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
function Tn(e) {
  return e != null ? or[e] : void 0;
}
function Vn(e, t, n) {
  const a = Tn(n);
  return te(e, t, a);
}
function En(e, t, n, a) {
  const r = t.add({ weeks: e }), o = [];
  let s = Vn(r, n, a);
  for (; o.length < 7; ) {
    o.push(s);
    let c = s.add({ days: 1 });
    if (L(s, c)) break;
    s = c;
  }
  return o;
}
function sr(e, t, n, a) {
  const r = Tn(a), o = n ?? Ma(e, t, r);
  return [...new Array(o).keys()].map((c) => En(c, e, t, a));
}
function ir(e, t) {
  const n = new H(e, { weekday: "long", timeZone: t }), a = new H(e, { weekday: "short", timeZone: t }), r = new H(e, { weekday: "narrow", timeZone: t });
  return (o) => {
    const s = o instanceof Date ? o : o.toDate(t);
    return {
      value: o,
      short: a.format(s),
      long: n.format(s),
      narrow: r.format(s)
    };
  };
}
function lr(e, t, n, a) {
  const r = Vn(e, a, t), o = [...new Array(7).keys()], s = ir(a, n);
  return o.map((c) => s(r.add({ days: c })));
}
function cr(e, t = "long", n) {
  if (!n || n.calendar.identifier === "gregory" || n.calendar.identifier === "iso8601") {
    const s = new Date(2021, 0, 1), c = [];
    for (let f = 0; f < 12; f++)
      c.push(s.toLocaleString(e, { month: t })), s.setMonth(s.getMonth() + 1);
    return c;
  }
  const a = n.calendar.getMonthsInYear(n), r = new H(e, {
    month: t,
    calendar: n.calendar.identifier
  }), o = [];
  for (let s = 1; s <= a; s++) {
    const c = n.set({ month: s });
    o.push(r.format(c.toDate("UTC")));
  }
  return o;
}
function Wt(e, t) {
  const n = te(e, t, "mon"), a = n.year, r = n.set({ month: 1, day: 4 }), o = te(r, t, "mon"), s = n.calendar.toJulianDay(n), c = o.calendar.toJulianDay(o);
  if (s >= c)
    return 1 + Math.floor((s - c) / 7);
  const f = n.set({ year: a - 1, month: 1, day: 4 }), h = te(f, t, "mon"), v = h.calendar.toJulianDay(h);
  return 1 + Math.floor((s - v) / 7);
}
function ur(e) {
  const t = [];
  for (let n = e.from; n <= e.to; n += 1) t.push(n);
  return t;
}
var dr = 1900, fr = 2099;
function gr(e, t, n) {
  const a = e.calendar, r = t?.year ?? E(new _(dr, 1, 1), a).year, o = n?.year ?? E(new _(fr, 12, 31), a).year;
  return { from: r, to: o };
}
var hr = 10;
function vr(e) {
  if (e) {
    if (e.length === 3) return e.padEnd(4, "0");
    if (e.length === 2) {
      const t = (/* @__PURE__ */ new Date()).getFullYear(), n = Math.floor(t / 100) * 100, a = parseInt(e.slice(-2), 10), r = n + a;
      return r > t + hr ? (r - 100).toString() : r.toString();
    }
    return e;
  }
}
function fe(e, t) {
  const n = t?.strict ? 10 : 12, a = e - e % 10, r = [];
  for (let o = 0; o < n; o += 1) {
    const s = a + o;
    r.push(s);
  }
  return r;
}
function $e(e, t) {
  const n = Ze(e ?? yt());
  return t ? E(n, t) : n;
}
function Te(e, t, n, a) {
  return function(o) {
    const { startDate: s, focusedDate: c } = o, f = Sn(s, e);
    return W(c, n, a) ? {
      startDate: s,
      focusedDate: Y(c, n, a),
      endDate: f
    } : c.compare(s) < 0 ? {
      startDate: St(c, e, t, n, a),
      focusedDate: Y(c, n, a),
      endDate: f
    } : c.compare(f) > 0 ? {
      startDate: se(c, e, t, n, a),
      endDate: f,
      focusedDate: Y(c, n, a)
    } : {
      startDate: s,
      endDate: f,
      focusedDate: Y(c, n, a)
    };
  };
}
function In(e, t, n, a, r, o) {
  const s = Te(n, a, r, o), c = t.add(n);
  return s({
    focusedDate: e.add(n),
    startDate: se(
      we(e, c, n, a, r, o),
      n,
      a
    )
  });
}
function Cn(e, t, n, a, r, o) {
  const s = Te(n, a, r, o);
  let c = t.subtract(n);
  return s({
    focusedDate: e.subtract(n),
    startDate: se(
      we(e, c, n, a, r, o),
      n,
      a
    )
  });
}
function mr(e, t, n, a, r, o, s) {
  const c = Te(a, r, o, s);
  if (!n && !a.days)
    return c({
      focusedDate: e.add(Dt(a)),
      startDate: t
    });
  if (a.days)
    return In(e, t, a, r, o, s);
  if (a.weeks)
    return c({
      focusedDate: e.add({ months: 1 }),
      startDate: t
    });
  if (a.months || a.years)
    return c({
      focusedDate: e.add({ years: 1 }),
      startDate: t
    });
}
function yr(e, t, n, a, r, o, s) {
  const c = Te(a, r, o, s);
  if (!n && !a.days)
    return c({
      focusedDate: e.subtract(Dt(a)),
      startDate: t
    });
  if (a.days)
    return Cn(e, t, a, r, o, s);
  if (a.weeks)
    return c({
      focusedDate: e.subtract({ months: 1 }),
      startDate: t
    });
  if (a.months || a.years)
    return c({
      focusedDate: e.subtract({ years: 1 }),
      startDate: t
    });
}
var Rn = (e, t) => e ? /\d/.test(e) || t.includes(e) || e.length !== 1 : !0, pr = (e, t) => e.split("").filter((n) => Rn(n, t)).join(""), _t = /* @__PURE__ */ new Map();
function br(e) {
  let t = _t.get(e);
  if (t != null) return t;
  const a = new Intl.DateTimeFormat(e).formatToParts(/* @__PURE__ */ new Date()).find((r) => r.type === "literal");
  return t = a ? a.value : "/", _t.set(e, t), t;
}
var Gt = (e) => e != null && e.length === 4, $r = (e) => e != null && parseFloat(e) <= 12, Sr = (e) => e != null && parseFloat(e) <= 31;
function Dr(e, t, n) {
  const a = wr(t, n);
  let { year: r, month: o, day: s } = Tr(a, e) ?? {};
  if (r != null || o != null || s != null) {
    const h = /* @__PURE__ */ new Date();
    r || (r = h.getFullYear().toString()), o || (o = (h.getMonth() + 1).toString()), s || (s = h.getDate().toString());
  }
  if (Gt(r) || (r = vr(r)), Gt(r) && $r(o) && Sr(s))
    return new _(+r, +o, +s);
  const f = Date.parse(e);
  if (!isNaN(f)) {
    const h = new Date(f);
    return new _(h.getFullYear(), h.getMonth() + 1, h.getDate());
  }
}
function wr(e, t) {
  return new H(e, { day: "numeric", month: "numeric", year: "numeric", timeZone: t }).formatToParts(new Date(2e3, 11, 25)).map(({ type: r, value: o }) => r === "literal" ? `${o}?` : `((?!=<${r}>)\\d+)?`).join("");
}
function Tr(e, t) {
  const n = t.match(e);
  return e.toString().match(/<(.+?)>/g)?.map((a) => {
    const r = a.match(/<(.+)>/);
    return !r || r.length <= 0 ? null : a.match(/<(.+)>/)?.[1];
  }).reduce((a, r, o) => (r && (n && n.length > o ? a[r] = n[o + 1] : a[r] = null), a), {});
}
function Zt(e, t, n) {
  const a = re(nn(n));
  switch (e) {
    case "thisWeek":
      return [te(a, t), Lt(a, t)];
    case "thisMonth":
      return [j(a), a];
    case "thisQuarter":
      return [j(a).add({ months: -((a.month - 1) % 3) }), a];
    case "thisYear":
      return [Se(a), a];
    case "last3Days":
      return [a.add({ days: -2 }), a];
    case "last7Days":
      return [a.add({ days: -6 }), a];
    case "last14Days":
      return [a.add({ days: -13 }), a];
    case "last30Days":
      return [a.add({ days: -29 }), a];
    case "last90Days":
      return [a.add({ days: -89 }), a];
    case "lastMonth":
      return [j(a.add({ months: -1 })), ct(a.add({ months: -1 }))];
    case "lastQuarter":
      return [
        j(a.add({ months: -((a.month - 1) % 3) - 3 })),
        ct(a.add({ months: -((a.month - 1) % 3) - 1 }))
      ];
    case "lastWeek":
      return [te(a, t).add({ weeks: -1 }), Lt(a, t).add({ weeks: -1 })];
    case "lastYear":
      return [Se(a.add({ years: -1 })), Ra(a.add({ years: -1 }))];
    default:
      throw new Error(`Invalid date range preset: ${e}`);
  }
}
var Vr = (e, t) => e.ids?.label?.(t) ?? `datepicker:${e.id}:label:${t}`, Er = (e) => e.ids?.root ?? `datepicker:${e.id}`, Ir = (e, t) => e.ids?.table?.(t) ?? `datepicker:${e.id}:table:${t}`, ht = (e) => e.ids?.content ?? `datepicker:${e.id}:content`, it = (e, t) => e.ids?.cellTrigger?.(t) ?? `datepicker:${e.id}:cell-trigger:${t}`, Cr = (e, t) => e.ids?.prevTrigger?.(t) ?? `datepicker:${e.id}:prev:${t}`, Rr = (e, t) => e.ids?.nextTrigger?.(t) ?? `datepicker:${e.id}:next:${t}`, xr = (e, t) => e.ids?.viewTrigger?.(t) ?? `datepicker:${e.id}:view:${t}`, xn = (e) => e.ids?.clearTrigger ?? `datepicker:${e.id}:clear`, Mn = (e) => e.ids?.control ?? `datepicker:${e.id}:control`, jt = (e, t) => e.ids?.input?.(t) ?? `datepicker:${e.id}:input:${t}`, Pn = (e) => e.ids?.trigger ?? `datepicker:${e.id}:trigger`, On = (e) => e.ids?.positioner ?? `datepicker:${e.id}:positioner`, kn = (e) => e.ids?.monthSelect ?? `datepicker:${e.id}:month-select`, An = (e) => e.ids?.yearSelect ?? `datepicker:${e.id}:year-select`, Kt = (e, t) => ga(Be(e), `[data-part=table-cell-trigger][data-view=${t}][data-focus]:not([data-outside-range])`), Ae = (e) => e.getById(Pn(e)), Be = (e) => e.getById(ht(e)), be = (e) => fa(Ln(e), "[data-part=input]"), Mr = (e) => e.getById(An(e)), Pr = (e) => e.getById(kn(e)), Or = (e) => e.getById(xn(e)), qt = (e) => e.getById(On(e)), Ln = (e) => e.getById(Mn(e));
function vt(e) {
  const [t, n] = e;
  let a;
  return !t || !n ? a = e : a = t.compare(n) <= 0 ? e : [n, t], a;
}
function de(e, t) {
  const [n, a] = t;
  return !n || !a ? !1 : n.compare(e) <= 0 && a.compare(e) >= 0;
}
function Le(e) {
  return e.slice().filter((t) => t != null).sort((t, n) => t.compare(n));
}
function kr(e) {
  return Ye(e, {
    year: "calendar decade",
    month: "calendar year",
    day: "calendar month"
  });
}
var Ar = {
  day: "dd",
  month: "mm",
  year: "yyyy"
};
function Lr(e) {
  return new H(e).formatToParts(/* @__PURE__ */ new Date()).map((t) => Ar[t.type] ?? t.value).join("");
}
var Jt = (e) => !Number.isNaN(e.day) && !Number.isNaN(e.month) && !Number.isNaN(e.year), Nr = {
  dayCell(e) {
    return e.unavailable ? `Not available. ${e.valueText}` : e.firstInRange ? `Starting range from ${e.valueText}` : e.lastInRange ? `Range ending at ${e.valueText}` : e.selected ? `Selected date. ${e.valueText}` : `Choose ${e.valueText}`;
  },
  trigger(e) {
    return e ? "Close calendar" : "Open calendar";
  },
  viewTrigger(e) {
    return Ye(e, {
      year: "Switch to month view",
      month: "Switch to day view",
      day: "Switch to year view"
    });
  },
  presetTrigger(e) {
    const [t = "", n = ""] = e;
    return `select ${t} to ${n}`;
  },
  prevTrigger(e) {
    return Ye(e, {
      year: "Switch to previous decade",
      month: "Switch to previous year",
      day: "Switch to previous month"
    });
  },
  nextTrigger(e) {
    return Ye(e, {
      year: "Switch to next decade",
      month: "Switch to next year",
      day: "Switch to next month"
    });
  },
  // TODO: Revisit this
  placeholder() {
    return { day: "dd", month: "mm", year: "yyyy" };
  },
  content: "calendar",
  monthSelect: "Select month",
  yearSelect: "Select year",
  clearTrigger: "Clear selected dates",
  weekColumnHeader: "Wk",
  weekNumberCell(e) {
    return `Week ${e}`;
  }
};
function J(e, t) {
  return e ? e === "day" ? 0 : e === "month" ? 1 : 2 : t || 0;
}
function wt(e) {
  return e === 0 ? "day" : e === 1 ? "month" : "year";
}
function Tt(e, t, n) {
  return wt(
    va(J(e, 0), J(t, 0), J(n, 2))
  );
}
function Fr(e, t) {
  return J(e, 0) > J(t, 0);
}
function Yr(e, t) {
  return J(e, 0) < J(t, 0);
}
function Hr(e, t, n) {
  const a = J(e, 0) + 1;
  return Tt(wt(a), t, n);
}
function Br(e, t, n) {
  const a = J(e, 0) - 1;
  return Tt(wt(a), t, n);
}
var Ur = ["day", "month", "year"];
function Wr(e) {
  Ur.forEach((t) => e(t));
}
var _r = ha(
  (e) => [e.view, e.startValue.toString(), e.endValue.toString(), e.locale],
  ([e], t) => {
    const { startValue: n, endValue: a, locale: r, timeZone: o, selectionMode: s } = t;
    if (e === "year") {
      const y = fe(n.year, { strict: !0 }), D = y.at(0).toString(), m = y.at(-1).toString();
      return { start: D, end: m, formatted: `${D} - ${m}` };
    }
    if (e === "month") {
      const y = new H(r, {
        year: "numeric",
        timeZone: o,
        calendar: n.calendar.identifier
      }), D = y.format(n.toDate(o)), m = y.format(a.toDate(o)), p = s === "range" ? `${D} - ${m}` : D;
      return { start: D, end: m, formatted: p };
    }
    const c = new H(r, {
      month: "long",
      year: "numeric",
      timeZone: o,
      calendar: n.calendar.identifier
    }), f = c.format(n.toDate(o)), h = c.format(a.toDate(o)), v = s === "range" ? `${f} - ${h}` : f;
    return { start: f, end: h, formatted: v };
  }
);
function Gr(e, t) {
  const { state: n, context: a, prop: r, send: o, computed: s, scope: c } = e, f = a.get("startValue"), h = s("endValue"), v = a.get("value"), y = a.get("focusedValue"), D = a.get("hoveredValue"), m = D ? vt([v[0], D]) : [], p = !!r("disabled"), P = !!r("readOnly"), ne = !!r("invalid"), ie = s("isInteractive"), Ve = v.length === 0, k = r("min"), A = r("max"), V = r("locale"), T = r("timeZone"), Ke = r("startOfWeek"), Un = n.matches("focused"), G = n.matches("open"), I = r("selectionMode") === "range", Wn = r("selectionMode") === "multiple", Vt = r("isDateUnavailable"), qe = r("maxSelectedDates"), Et = Wn && qe != null && v.length >= qe, ve = a.get("currentPlacement"), It = ve ? ca(ve) : void 0, _n = ua({
    ...r("positioning"),
    placement: ve
  }), Ct = br(V), N = { ...Nr, ...r("translations") };
  function Je(u = f) {
    const i = r("fixedWeeks") ? 6 : void 0;
    return sr(u, V, i, Ke);
  }
  function Rt(u = {}) {
    const { format: i } = u;
    return cr(V, i, y).map((l, d) => {
      const $ = d + 1, F = y.set({ month: $ }), C = W(F, k, A);
      return { label: l, value: $, disabled: C };
    });
  }
  function Gn() {
    const u = gr(y, k, A);
    return ur(u).map((l) => ({
      label: l.toString(),
      value: l,
      disabled: !ze(l, k?.year, A?.year)
    }));
  }
  function Qe(u) {
    return Bt(u, Vt, V, k, A);
  }
  function xt(u) {
    const i = f ?? $e(T, y.calendar);
    o({ type: "FOCUS.SET", value: i.set({ month: u }) });
  }
  function Mt(u) {
    const i = f ?? $e(T, y.calendar);
    o({ type: "FOCUS.SET", value: i.set({ year: u }) });
  }
  function Ee(u) {
    const { value: i, disabled: l } = u, d = y.set({ year: i }), F = !fe(f.year, { strict: !0 }).includes(i), C = ze(i, k?.year, A?.year), U = I && de(d, v), Q = I && v[0] && ye(d, v[0]), le = I && v[1] && ye(d, v[1]), ae = I && m.length > 0, ce = ae && de(d, m), X = ae && m[0] && ye(d, m[0]), z = ae && m[1] && ye(d, m[1]), Ce = {
      focused: y.year === u.value,
      selectable: !F && C,
      outsideRange: F,
      selected: !!v.find((Re) => Re && Re.year === i),
      valueText: i.toString(),
      inRange: U || ce,
      firstInRange: !!Q,
      lastInRange: !!le,
      inHoveredRange: !!ce,
      firstInHoveredRange: !!X,
      lastInHoveredRange: !!z,
      value: d,
      get disabled() {
        return l || !Ce.selectable;
      }
    };
    return Ce;
  }
  function Ie(u) {
    const { value: i, disabled: l } = u, d = y.set({ month: i }), $ = Ut(V, T, y), F = I && de(d, v), C = I && v[0] && me(d, v[0]), U = I && v[1] && me(d, v[1]), Q = I && m.length > 0, le = Q && de(d, m), ae = Q && m[0] && me(d, m[0]), ce = Q && m[1] && me(d, m[1]), X = {
      focused: y.month === u.value,
      selectable: !W(d, k, A),
      selected: !!v.find((z) => z && z.month === i && z.year === y.year),
      valueText: $.format(d.toDate(T)),
      inRange: F || le,
      firstInRange: !!C,
      lastInRange: !!U,
      inHoveredRange: !!le,
      firstInHoveredRange: !!ae,
      lastInHoveredRange: !!ce,
      outsideRange: !1,
      value: d,
      get disabled() {
        return l || !X.selectable;
      }
    };
    return X;
  }
  function Xe(u) {
    const { value: i, disabled: l, visibleRange: d = s("visibleRange") } = u, $ = wn(V, T, y), F = Dt(s("visibleDuration")), C = r("outsideDaySelectable"), U = d.start.add(F).subtract({ days: 1 }), Q = W(i, d.start, U), le = I && de(i, v), ae = I && v[0] && L(i, v[0]), ce = I && v[1] && L(i, v[1]), X = I && m.length > 0, z = X && de(i, m), Ce = X && m[0] && L(i, m[0]), Re = X && m[1] && L(i, m[1]), Pt = v.some((Ot) => Ot != null && L(i, Ot)), xe = {
      invalid: W(i, k, A),
      disabled: l || !C && Q || W(i, k, A) || // Disable unselected dates when max is reached in multiple selection mode
      Et && !Pt,
      selected: Pt,
      unavailable: Bt(i, Vt, V, k, A) && !l,
      outsideRange: Q,
      today: Va(i, T),
      weekend: Oa(i, V),
      value: i,
      valueText: $.format(i.toDate(T)),
      get focused() {
        return y != null && L(i, y) && (!xe.outsideRange || C);
      },
      get selectable() {
        return !xe.disabled && !xe.unavailable;
      },
      // Range states
      inRange: le || z,
      firstInRange: ae,
      lastInRange: ce,
      // Preview range states
      inHoveredRange: z,
      firstInHoveredRange: Ce,
      lastInHoveredRange: Re
    };
    return xe;
  }
  function Zn(u) {
    const { view: i = "day", id: l } = u;
    return [i, l].filter(Boolean).join(" ");
  }
  return {
    focused: Un,
    open: G,
    disabled: p,
    invalid: ne,
    readOnly: P,
    inline: !!r("inline"),
    numOfMonths: r("numOfMonths"),
    showWeekNumbers: !!r("showWeekNumbers"),
    selectionMode: r("selectionMode"),
    maxSelectedDates: qe,
    isMaxSelected: Et,
    view: a.get("view"),
    getRangePresetValue(u) {
      return Zt(u, V, T);
    },
    getWeekNumber(u) {
      const i = u[0];
      return i ? Wt(i, V) : 0;
    },
    getDaysInWeek(u, i = f) {
      return En(u, i, V, Ke);
    },
    getOffset(u) {
      const i = f.add(u), l = h.add(u), d = Ut(V, T, y);
      return {
        visibleRange: { start: i, end: l },
        weeks: Je(i),
        visibleRangeText: {
          start: d.format(i.toDate(T)),
          end: d.format(l.toDate(T))
        }
      };
    },
    getMonthWeeks: Je,
    isUnavailable: Qe,
    weeks: Je(),
    weekDays: lr(f, Ke, T, V),
    visibleRangeText: s("visibleRangeText"),
    value: v,
    valueAsDate: v.filter((u) => u != null).map((u) => u.toDate(T)),
    valueAsString: s("valueAsString"),
    focusedValue: y,
    focusedValueAsDate: y?.toDate(T),
    focusedValueAsString: r("format")(y, { locale: V, timeZone: T }),
    visibleRange: s("visibleRange"),
    selectToday() {
      const u = Y($e(T, y.calendar), k, A);
      o({ type: "VALUE.SET", value: [u] });
    },
    setValue(u) {
      const i = u.map((l) => Y(l, k, A));
      o({ type: "VALUE.SET", value: i });
    },
    setTime(u, i = 0) {
      const l = Array.from(v);
      let d = l[i];
      d && ("hour" in d || (d = B(d)), d = d.set({
        hour: u.hour ?? ("hour" in d ? d.hour : 0),
        minute: u.minute ?? ("minute" in d ? d.minute : 0),
        second: u.second ?? ("second" in d ? d.second : 0),
        millisecond: u.millisecond ?? ("millisecond" in d ? d.millisecond : 0)
      }), l[i] = Y(d, k, A), o({ type: "VALUE.SET", value: l }));
    },
    clearValue(u = {}) {
      const { focus: i = !0 } = u;
      o({ type: "VALUE.CLEAR", focus: i });
    },
    setFocusedValue(u) {
      o({ type: "FOCUS.SET", value: u });
    },
    setOpen(u) {
      r("inline") || n.matches("open") === u || o({ type: u ? "OPEN" : "CLOSE" });
    },
    focusMonth: xt,
    focusYear: Mt,
    getYears: Gn,
    getMonths: Rt,
    getYearsGrid(u = {}) {
      const { columns: i = 1 } = u, l = fe(f.year, { strict: !0 }).map((d) => ({
        label: d.toString(),
        value: d,
        disabled: !ze(d, k?.year, A?.year)
      }));
      return kt(l, i);
    },
    getDecade() {
      const u = fe(f.year, { strict: !0 });
      return { start: u.at(0), end: u.at(-1) };
    },
    getMonthsGrid(u = {}) {
      const { columns: i = 1, format: l } = u;
      return kt(Rt({ format: l }), i);
    },
    format(u, i = { month: "long", year: "numeric" }) {
      return new H(V, {
        ...i,
        calendar: u.calendar.identifier
      }).format(u.toDate(T));
    },
    setView(u) {
      o({ type: "VIEW.SET", view: u });
    },
    goToNext() {
      o({ type: "GOTO.NEXT", view: a.get("view") });
    },
    goToPrev() {
      o({ type: "GOTO.PREV", view: a.get("view") });
    },
    getRootProps() {
      return t.element({
        ...b.root.attrs,
        dir: r("dir"),
        id: Er(c),
        "data-state": G ? "open" : "closed",
        "data-disabled": g(p),
        "data-readonly": g(P),
        "data-empty": g(Ve)
      });
    },
    getLabelProps(u = {}) {
      const { index: i = 0 } = u;
      return t.label({
        ...b.label.attrs,
        id: Vr(c, i),
        dir: r("dir"),
        htmlFor: jt(c, i),
        "data-state": G ? "open" : "closed",
        "data-index": i,
        "data-disabled": g(p),
        "data-readonly": g(P)
      });
    },
    getControlProps() {
      return t.element({
        ...b.control.attrs,
        dir: r("dir"),
        id: Mn(c),
        "data-disabled": g(p),
        "data-placeholder-shown": g(Ve)
      });
    },
    getRangeTextProps() {
      return t.element({
        ...b.rangeText.attrs,
        dir: r("dir")
      });
    },
    getContentProps() {
      return t.element({
        ...b.content.attrs,
        hidden: !G,
        dir: r("dir"),
        "data-state": G ? "open" : "closed",
        "data-placement": ve,
        "data-side": It,
        "data-inline": g(r("inline")),
        id: ht(c),
        tabIndex: -1,
        role: "application",
        "aria-roledescription": "datepicker",
        "aria-label": N.content
      });
    },
    getTableProps(u = {}) {
      const { view: i = "day", columns: l = i === "day" ? 7 : 4 } = u, d = Zn(u);
      return t.element({
        ...b.table.attrs,
        role: "grid",
        "data-columns": l,
        "aria-roledescription": kr(i),
        id: Ir(c, d),
        "aria-readonly": R(P),
        "aria-disabled": R(p),
        "aria-multiselectable": R(r("selectionMode") !== "single"),
        "data-view": i,
        dir: r("dir"),
        tabIndex: -1,
        onKeyDown($) {
          if ($.defaultPrevented) return;
          const C = {
            Enter() {
              i === "day" && Qe(y) || i === "month" && !Ie({ value: y.month }).selectable || i === "year" && !Ee({ value: y.year }).selectable || o({ type: "TABLE.ENTER", view: i, columns: l, focus: !0 });
            },
            ArrowLeft() {
              o({ type: "TABLE.ARROW_LEFT", view: i, columns: l, focus: !0 });
            },
            ArrowRight() {
              o({ type: "TABLE.ARROW_RIGHT", view: i, columns: l, focus: !0 });
            },
            ArrowUp() {
              o({ type: "TABLE.ARROW_UP", view: i, columns: l, focus: !0 });
            },
            ArrowDown() {
              o({ type: "TABLE.ARROW_DOWN", view: i, columns: l, focus: !0 });
            },
            PageUp(U) {
              o({ type: "TABLE.PAGE_UP", larger: U.shiftKey, view: i, columns: l, focus: !0 });
            },
            PageDown(U) {
              o({ type: "TABLE.PAGE_DOWN", larger: U.shiftKey, view: i, columns: l, focus: !0 });
            },
            Home() {
              o({ type: "TABLE.HOME", view: i, columns: l, focus: !0 });
            },
            End() {
              o({ type: "TABLE.END", view: i, columns: l, focus: !0 });
            }
          }[ta($, {
            dir: r("dir")
          })];
          C && (C($), $.preventDefault(), $.stopPropagation());
        },
        onPointerLeave() {
          o({ type: "TABLE.POINTER_LEAVE" });
        },
        onPointerDown() {
          o({ type: "TABLE.POINTER_DOWN", view: i });
        },
        onPointerUp() {
          o({ type: "TABLE.POINTER_UP", view: i });
        }
      });
    },
    getTableHeadProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.tableHead.attrs,
        "aria-hidden": !0,
        dir: r("dir"),
        "data-view": i,
        "data-disabled": g(p)
      });
    },
    getTableHeaderProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.tableHeader.attrs,
        dir: r("dir"),
        "data-view": i,
        "data-disabled": g(p)
      });
    },
    getTableBodyProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.tableBody.attrs,
        "data-view": i,
        "data-disabled": g(p)
      });
    },
    getTableRowProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.tableRow.attrs,
        "aria-disabled": R(p),
        "data-disabled": g(p),
        "data-view": i
      });
    },
    getWeekNumberHeaderCellProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.tableCell.attrs,
        scope: "col",
        "aria-label": N.weekColumnHeader,
        "data-view": i,
        "data-type": "week-number",
        "data-disabled": g(p)
      });
    },
    getWeekNumberCellProps(u) {
      const { weekIndex: i, week: l } = u, d = l[0] ? Wt(l[0], V) : 0;
      return t.element({
        ...b.tableCell.attrs,
        role: "rowheader",
        "aria-label": N.weekNumberCell?.(d),
        "data-view": "day",
        "data-week-index": i,
        "data-type": "week-number",
        "data-disabled": g(p)
      });
    },
    getDayTableCellState: Xe,
    getDayTableCellProps(u) {
      const { value: i } = u, l = Xe(u);
      return t.element({
        ...b.tableCell.attrs,
        role: "gridcell",
        "aria-disabled": R(!l.selectable),
        "aria-selected": l.selected || l.inRange,
        "aria-invalid": R(l.invalid),
        "aria-current": l.today ? "date" : void 0,
        "data-value": i.toString()
      });
    },
    getDayTableCellTriggerProps(u) {
      const { value: i } = u, l = Xe(u);
      return t.element({
        ...b.tableCellTrigger.attrs,
        id: it(c, i.toString()),
        role: "button",
        dir: r("dir"),
        tabIndex: l.focused ? 0 : -1,
        "aria-label": N.dayCell(l),
        "aria-disabled": R(!l.selectable),
        "aria-invalid": R(l.invalid),
        "data-disabled": g(!l.selectable),
        "data-selectable": g(l.selectable),
        "data-selected": g(l.selected),
        "data-value": i.toString(),
        "data-view": "day",
        "data-today": g(l.today),
        "data-focus": g(l.focused),
        "data-unavailable": g(l.unavailable),
        "data-range-start": g(l.firstInRange),
        "data-range-end": g(l.lastInRange),
        "data-in-range": g(l.inRange),
        "data-outside-range": g(l.outsideRange),
        "data-weekend": g(l.weekend),
        "data-in-hover-range": g(l.inHoveredRange),
        "data-hover-range-start": g(l.firstInHoveredRange),
        "data-hover-range-end": g(l.lastInHoveredRange),
        onClick(d) {
          d.defaultPrevented || l.selectable && o({ type: "CELL.CLICK", cell: "day", value: i });
        },
        onPointerMove: I ? (d) => {
          if (d.pointerType === "touch" || !l.selectable) return;
          const $ = !c.isActiveElement(d.currentTarget);
          D && Ta(i, D) || o({
            type: "CELL.POINTER_MOVE",
            cell: "day",
            value: i,
            focus: $,
            outsideRange: l.outsideRange
          });
        } : void 0
      });
    },
    getMonthTableCellState: Ie,
    getMonthTableCellProps(u) {
      const { value: i, columns: l } = u, d = Ie(u);
      return t.element({
        ...b.tableCell.attrs,
        dir: r("dir"),
        colSpan: l,
        role: "gridcell",
        "aria-selected": R(d.selected || d.inRange),
        "data-selected": g(d.selected),
        "aria-disabled": R(!d.selectable),
        "data-value": i
      });
    },
    getMonthTableCellTriggerProps(u) {
      const { value: i } = u, l = Ie(u);
      return t.element({
        ...b.tableCellTrigger.attrs,
        id: it(c, i.toString()),
        role: "button",
        dir: r("dir"),
        tabIndex: l.focused ? 0 : -1,
        "aria-label": l.valueText,
        "aria-disabled": R(!l.selectable),
        "data-disabled": g(!l.selectable),
        "data-selectable": g(l.selectable),
        "data-selected": g(l.selected),
        "data-value": i,
        "data-view": "month",
        "data-focus": g(l.focused),
        "data-outside-range": g(l.outsideRange),
        "data-range-start": g(l.firstInRange),
        "data-range-end": g(l.lastInRange),
        "data-in-range": g(l.inRange),
        "data-in-hover-range": g(l.inHoveredRange),
        "data-hover-range-start": g(l.firstInHoveredRange),
        "data-hover-range-end": g(l.lastInHoveredRange),
        onClick(d) {
          d.defaultPrevented || l.selectable && o({ type: "CELL.CLICK", cell: "month", value: i });
        },
        onPointerMove: I ? (d) => {
          if (d.pointerType === "touch" || !l.selectable) return;
          const $ = !c.isActiveElement(d.currentTarget);
          D && l.value && me(l.value, D) || o({ type: "CELL.POINTER_MOVE", cell: "month", value: l.value, focus: $ });
        } : void 0
      });
    },
    getYearTableCellState: Ee,
    getYearTableCellProps(u) {
      const { value: i, columns: l } = u, d = Ee(u);
      return t.element({
        ...b.tableCell.attrs,
        dir: r("dir"),
        colSpan: l,
        role: "gridcell",
        "aria-selected": R(d.selected || d.inRange),
        "data-selected": g(d.selected),
        "aria-disabled": R(!d.selectable),
        "data-value": i
      });
    },
    getYearTableCellTriggerProps(u) {
      const { value: i } = u, l = Ee(u);
      return t.element({
        ...b.tableCellTrigger.attrs,
        id: it(c, i.toString()),
        role: "button",
        dir: r("dir"),
        tabIndex: l.focused ? 0 : -1,
        "aria-label": l.valueText,
        "aria-disabled": R(!l.selectable),
        "data-disabled": g(!l.selectable),
        "data-selectable": g(l.selectable),
        "data-selected": g(l.selected),
        "data-value": i,
        "data-view": "year",
        "data-focus": g(l.focused),
        "data-outside-range": g(l.outsideRange),
        "data-range-start": g(l.firstInRange),
        "data-range-end": g(l.lastInRange),
        "data-in-range": g(l.inRange),
        "data-in-hover-range": g(l.inHoveredRange),
        "data-hover-range-start": g(l.firstInHoveredRange),
        "data-hover-range-end": g(l.lastInHoveredRange),
        onClick(d) {
          d.defaultPrevented || l.selectable && o({ type: "CELL.CLICK", cell: "year", value: i });
        },
        onPointerMove: I ? (d) => {
          if (d.pointerType === "touch" || !l.selectable) return;
          const $ = !c.isActiveElement(d.currentTarget);
          D && l.value && ye(l.value, D) || o({ type: "CELL.POINTER_MOVE", cell: "year", value: l.value, focus: $ });
        } : void 0
      });
    },
    getNextTriggerProps(u = {}) {
      const { view: i = "day" } = u, l = p || !s("isNextVisibleRangeValid");
      return t.button({
        ...b.nextTrigger.attrs,
        dir: r("dir"),
        id: Rr(c, i),
        type: "button",
        "aria-label": N.nextTrigger(i),
        disabled: l,
        "data-disabled": g(l),
        onClick(d) {
          d.defaultPrevented || o({ type: "GOTO.NEXT", view: i });
        }
      });
    },
    getPrevTriggerProps(u = {}) {
      const { view: i = "day" } = u, l = p || !s("isPrevVisibleRangeValid");
      return t.button({
        ...b.prevTrigger.attrs,
        dir: r("dir"),
        id: Cr(c, i),
        type: "button",
        "aria-label": N.prevTrigger(i),
        disabled: l,
        "data-disabled": g(l),
        onClick(d) {
          d.defaultPrevented || o({ type: "GOTO.PREV", view: i });
        }
      });
    },
    getClearTriggerProps() {
      return t.button({
        ...b.clearTrigger.attrs,
        id: xn(c),
        dir: r("dir"),
        type: "button",
        "aria-label": N.clearTrigger,
        hidden: !v.length,
        onClick(u) {
          u.defaultPrevented || o({ type: "VALUE.CLEAR" });
        }
      });
    },
    getTriggerProps() {
      return t.button({
        ...b.trigger.attrs,
        id: Pn(c),
        dir: r("dir"),
        type: "button",
        "data-placement": ve,
        "data-side": It,
        "aria-label": N.trigger(G),
        "aria-controls": ht(c),
        "aria-expanded": G,
        "data-state": G ? "open" : "closed",
        "data-placeholder-shown": g(Ve),
        "aria-haspopup": "grid",
        disabled: p,
        onClick(u) {
          u.defaultPrevented || ie && o({ type: "TRIGGER.CLICK" });
        }
      });
    },
    getViewProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.view.attrs,
        "data-view": i,
        hidden: a.get("view") !== i
      });
    },
    getViewTriggerProps(u = {}) {
      const { view: i = "day" } = u;
      return t.button({
        ...b.viewTrigger.attrs,
        "data-view": i,
        dir: r("dir"),
        id: xr(c, i),
        type: "button",
        disabled: p,
        "aria-label": N.viewTrigger(i),
        onClick(l) {
          l.defaultPrevented || ie && o({ type: "VIEW.TOGGLE", src: "viewTrigger" });
        }
      });
    },
    getViewControlProps(u = {}) {
      const { view: i = "day" } = u;
      return t.element({
        ...b.viewControl.attrs,
        "data-view": i,
        dir: r("dir")
      });
    },
    getInputProps(u = {}) {
      const { index: i = 0, fixOnBlur: l = !0 } = u;
      return t.input({
        ...b.input.attrs,
        id: jt(c, i),
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: "false",
        dir: r("dir"),
        name: r("name"),
        "data-index": i,
        "data-state": G ? "open" : "closed",
        "data-placeholder-shown": g(Ve),
        readOnly: P,
        disabled: p,
        required: r("required"),
        "aria-invalid": R(ne),
        "data-invalid": g(ne),
        placeholder: r("placeholder") || Lr(V),
        defaultValue: s("valueAsString")[i],
        onBeforeInput(d) {
          const { data: $ } = ea(d);
          Rn($, Ct) || d.preventDefault();
        },
        onClick(d) {
          d.defaultPrevented || r("openOnClick") && ie && o({ type: "OPEN", src: "input.click" });
        },
        onFocus() {
          o({ type: "INPUT.FOCUS", index: i });
        },
        onBlur(d) {
          const $ = d.currentTarget.value.trim();
          o({ type: "INPUT.BLUR", value: $, index: i, fixOnBlur: l });
        },
        onKeyDown(d) {
          if (d.defaultPrevented || !ie) return;
          const F = {
            Enter(C) {
              na(C) || Qe(y) || C.currentTarget.value.trim() !== "" && o({ type: "INPUT.ENTER", value: C.currentTarget.value, index: i });
            }
          }[d.key];
          F && (F(d), d.preventDefault());
        },
        onInput(d) {
          const $ = d.currentTarget.value;
          o({ type: "INPUT.CHANGE", value: pr($, Ct), index: i });
        }
      });
    },
    getMonthSelectProps() {
      return t.select({
        ...b.monthSelect.attrs,
        id: kn(c),
        "aria-label": N.monthSelect,
        disabled: p,
        dir: r("dir"),
        defaultValue: f.month,
        onChange(u) {
          xt(Number(u.currentTarget.value));
        }
      });
    },
    getYearSelectProps() {
      return t.select({
        ...b.yearSelect.attrs,
        id: An(c),
        disabled: p,
        "aria-label": N.yearSelect,
        dir: r("dir"),
        defaultValue: f.year,
        onChange(u) {
          Mt(Number(u.currentTarget.value));
        }
      });
    },
    getPositionerProps() {
      return t.element({
        id: On(c),
        ...b.positioner.attrs,
        dir: r("dir"),
        style: _n.floating
      });
    },
    getPresetTriggerProps(u) {
      const i = Array.isArray(u.value) ? u.value : Zt(u.value, V, T), l = i.filter((d) => d != null).map((d) => d.toDate(T).toDateString());
      return t.button({
        ...b.presetTrigger.attrs,
        "aria-label": N.presetTrigger(l),
        type: "button",
        onClick(d) {
          d.defaultPrevented || o({ type: "PRESET.CLICK", value: i });
        }
      });
    }
  };
}
var { and: x } = ra();
function Zr(e, t) {
  if (e?.length !== t?.length) return !1;
  const n = Math.max(e.length, t.length);
  for (let a = 0; a < n; a++)
    if (!ee(e[a], t[a])) return !1;
  return !0;
}
function Ne(e, t) {
  return e.map((n) => n == null ? "" : t("format")(n, { locale: t("locale"), timeZone: t("timeZone") }));
}
var jr = aa({
  props({ props: e }) {
    const t = e.locale || "en-US", n = e.timeZone || "UTC", a = e.selectionMode || "single", r = e.numOfMonths || 1;
    let o;
    if (e.createCalendar) {
      const p = new Intl.DateTimeFormat(t).resolvedOptions().calendar;
      p !== "gregory" && p !== "iso8601" && (o = e.createCalendar(p));
    }
    const s = (m) => !o || m.calendar.identifier === o.identifier ? m : E(m, o), c = e.defaultValue ? Le(e.defaultValue).map((m) => Y(s(m), e.min, e.max)) : void 0, f = e.value ? Le(e.value).map((m) => Y(s(m), e.min, e.max)) : void 0;
    let h = e.focusedValue || e.defaultFocusedValue || f?.[0] || c?.[0] || $e(n, o);
    h = Y(s(h), e.min, e.max);
    const v = "day", y = "year", D = Tt(e.view || v, v, y);
    return {
      locale: t,
      numOfMonths: r,
      timeZone: n,
      selectionMode: a,
      defaultView: D,
      minView: v,
      maxView: y,
      outsideDaySelectable: !1,
      closeOnSelect: !0,
      format(m, { locale: p, timeZone: P }) {
        return new H(p, {
          timeZone: P,
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          calendar: o?.identifier
        }).format(m.toDate(P));
      },
      parse(m, { locale: p, timeZone: P }) {
        return Dr(m, p, P);
      },
      ...e,
      focusedValue: typeof e.focusedValue > "u" ? void 0 : h,
      defaultFocusedValue: h,
      value: f,
      defaultValue: c ?? [],
      positioning: {
        placement: "bottom",
        ...e.positioning
      }
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") || e("inline") ? "open" : "idle";
  },
  refs() {
    return {
      announcer: void 0
    };
  },
  context({ prop: e, bindable: t, getContext: n }) {
    return {
      focusedValue: t(() => ({
        defaultValue: e("defaultFocusedValue"),
        value: e("focusedValue"),
        isEqual: ee,
        hash: (a) => a.toString(),
        sync: !0,
        onChange(a) {
          const r = n(), o = r.get("view"), s = r.get("value"), c = Ne(s, e);
          e("onFocusChange")?.({ value: s, valueAsString: c, view: o, focusedValue: a });
        }
      })),
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        isEqual: Zr,
        hash: (a) => a.map((r) => r?.toString() ?? "").join(","),
        onChange(a) {
          const r = n(), o = Ne(a, e);
          e("onValueChange")?.({ value: a, valueAsString: o, view: r.get("view") });
        }
      })),
      inputValue: t(() => ({
        defaultValue: ""
      })),
      activeIndex: t(() => ({
        defaultValue: 0,
        sync: !0
      })),
      hoveredValue: t(() => ({
        defaultValue: null,
        isEqual: ee
      })),
      view: t(() => ({
        defaultValue: e("defaultView"),
        value: e("view"),
        onChange(a) {
          e("onViewChange")?.({ view: a });
        }
      })),
      startValue: t(() => {
        const a = e("focusedValue") || e("defaultFocusedValue");
        return {
          defaultValue: Ht(a, "start", { months: e("numOfMonths") }, e("locale")),
          isEqual: ee,
          hash: (r) => r.toString()
        };
      }),
      currentPlacement: t(() => ({
        defaultValue: void 0
      })),
      restoreFocus: t(() => ({
        defaultValue: !1
      }))
    };
  },
  computed: {
    isInteractive: ({ prop: e }) => !e("disabled") && !e("readOnly"),
    visibleDuration: ({ prop: e }) => ({ months: e("numOfMonths") }),
    endValue: ({ context: e, computed: t }) => Sn(e.get("startValue"), t("visibleDuration")),
    visibleRange: ({ context: e, computed: t }) => ({ start: e.get("startValue"), end: t("endValue") }),
    visibleRangeText: ({ context: e, prop: t, computed: n }) => _r({
      view: e.get("view"),
      startValue: e.get("startValue"),
      endValue: n("endValue"),
      locale: t("locale"),
      timeZone: t("timeZone"),
      selectionMode: t("selectionMode")
    }),
    isPrevVisibleRangeValid: ({ context: e, prop: t }) => !nr(e.get("startValue"), t("min"), t("max")),
    isNextVisibleRangeValid: ({ prop: e, computed: t }) => !ar(t("endValue"), e("min"), e("max")),
    valueAsString: ({ context: e, prop: t }) => Ne(e.get("value"), t)
  },
  effects: ["setupLiveRegion"],
  watch({ track: e, prop: t, context: n, action: a, computed: r }) {
    e([() => t("locale")], () => {
      a(["setStartValue", "syncInputElement"]);
    }), e([() => n.hash("focusedValue")], () => {
      a(["setStartValue", "focusActiveCellIfNeeded", "setHoveredValueIfKeyboard"]);
    }), e([() => n.hash("startValue")], () => {
      a(["syncMonthSelectElement", "syncYearSelectElement", "invokeOnVisibleRangeChange"]);
    }), e([() => n.get("inputValue")], () => {
      a(["syncInputValue"]);
    }), e([() => n.hash("value")], () => {
      a(["syncInputElement"]);
    }), e([() => r("valueAsString").toString()], () => {
      a(["announceValueText"]);
    }), e([() => n.get("view")], () => {
      a(["focusActiveCell"]);
    }), e([() => t("open")], () => {
      a(["toggleVisibility"]);
    });
  },
  on: {
    "VALUE.SET": {
      actions: ["setDateValue", "setFocusedDate"]
    },
    "VIEW.SET": {
      actions: ["setView"]
    },
    "FOCUS.SET": {
      actions: ["setFocusedDate"]
    },
    "VALUE.CLEAR": {
      actions: [
        "clearDateValue",
        "clearFocusedDate",
        "setActiveIndexToStart",
        "clearHoveredDate",
        "focusFirstInputElement"
      ]
    },
    "INPUT.CHANGE": [
      {
        guard: "isInputValueEmpty",
        actions: ["setInputValue", "clearDateValue", "clearFocusedDate"]
      },
      {
        actions: ["setInputValue", "focusParsedDate"]
      }
    ],
    "INPUT.ENTER": {
      actions: ["focusParsedDate", "selectFocusedDate"]
    },
    "INPUT.FOCUS": {
      actions: ["setActiveIndex"]
    },
    "INPUT.BLUR": [
      {
        guard: "shouldFixOnBlur",
        actions: ["setActiveIndexToStart", "selectParsedDate"]
      },
      {
        actions: ["setActiveIndexToStart"]
      }
    ],
    "PRESET.CLICK": [
      {
        guard: "isOpenControlled",
        actions: ["setDateValue", "setFocusedDate", "invokeOnClose"]
      },
      {
        target: "focused",
        actions: ["setDateValue", "setFocusedDate", "focusInputElement"]
      }
    ],
    "GOTO.NEXT": [
      {
        guard: "isYearView",
        actions: ["focusNextDecade", "announceVisibleRange"]
      },
      {
        guard: "isMonthView",
        actions: ["focusNextYear", "announceVisibleRange"]
      },
      {
        actions: ["focusNextPage"]
      }
    ],
    "GOTO.PREV": [
      {
        guard: "isYearView",
        actions: ["focusPreviousDecade", "announceVisibleRange"]
      },
      {
        guard: "isMonthView",
        actions: ["focusPreviousYear", "announceVisibleRange"]
      },
      {
        actions: ["focusPreviousPage"]
      }
    ]
  },
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["focusFirstSelectedDate", "focusActiveCell"]
        },
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["focusFirstSelectedDate", "focusActiveCell", "invokeOnOpen"]
          }
        ],
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["focusFirstSelectedDate", "focusActiveCell", "invokeOnOpen"]
          }
        ]
      }
    },
    focused: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["focusFirstSelectedDate", "focusActiveCell"]
        },
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["focusFirstSelectedDate", "focusActiveCell", "invokeOnOpen"]
          }
        ],
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["focusFirstSelectedDate", "focusActiveCell", "invokeOnOpen"]
          }
        ]
      }
    },
    open: {
      tags: ["open"],
      effects: ["trackDismissableElement", "trackPositioning"],
      exit: ["clearHoveredDate", "resetView"],
      on: {
        "CONTROLLED.CLOSE": [
          {
            guard: x("shouldRestoreFocus", "isInteractOutsideEvent"),
            target: "focused",
            actions: ["focusTriggerElement"]
          },
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: ["focusInputElement"]
          },
          {
            target: "idle"
          }
        ],
        "CELL.CLICK": [
          {
            guard: "isAboveMinView",
            actions: ["setFocusedValueForView", "setPreviousView"]
          },
          {
            guard: x("isRangePicker", "hasSelectedRange"),
            actions: ["setActiveIndexToStart", "resetSelection", "setActiveIndexToEnd"]
          },
          // === Grouped transitions (based on `closeOnSelect` and `isOpenControlled`) ===
          {
            guard: x("isRangePicker", "isSelectingEndDate", "closeOnSelect", "isOpenControlled"),
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose",
              "setRestoreFocus"
            ]
          },
          {
            guard: x("isRangePicker", "isSelectingEndDate", "closeOnSelect"),
            target: "focused",
            actions: [
              "setFocusedDate",
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose",
              "focusInputElement"
            ]
          },
          {
            guard: x("isRangePicker", "isSelectingEndDate"),
            actions: ["setFocusedDate", "setSelectedDate", "setActiveIndexToStart", "clearHoveredDate"]
          },
          // ===
          {
            guard: "isRangePicker",
            actions: ["setFocusedDate", "setSelectedDate", "setActiveIndexToEnd"]
          },
          {
            guard: x("isMultiPicker", "canSelectDate"),
            actions: ["setFocusedDate", "toggleSelectedDate"]
          },
          {
            guard: "isMultiPicker",
            actions: ["setFocusedDate"]
          },
          // === Grouped transitions (based on `closeOnSelect` and `isOpenControlled`) ===
          {
            guard: x("closeOnSelect", "isOpenControlled"),
            actions: ["setFocusedDate", "setSelectedDate", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: ["setFocusedDate", "setSelectedDate", "invokeOnClose", "focusInputElement"]
          },
          {
            actions: ["setFocusedDate", "setSelectedDate"]
          }
          // ===
        ],
        "CELL.POINTER_MOVE": [
          {
            guard: x("isRangePicker", "isSelectingEndDate", "isDayPointerMoveOutsideVisibleMonth"),
            actions: ["setHoveredDate"]
          },
          {
            guard: x("isRangePicker", "isSelectingEndDate"),
            actions: ["setHoveredDate", "setFocusedDate"]
          }
        ],
        "TABLE.POINTER_LEAVE": {
          guard: "isRangePicker",
          actions: ["clearHoveredDate"]
        },
        "TABLE.POINTER_DOWN": {
          actions: ["disableTextSelection"]
        },
        "TABLE.POINTER_UP": {
          actions: ["enableTextSelection"]
        },
        "TABLE.ESCAPE": [
          {
            guard: "isOpenControlled",
            actions: ["focusFirstSelectedDate", "invokeOnClose"]
          },
          {
            target: "focused",
            actions: ["focusFirstSelectedDate", "invokeOnClose", "focusTriggerElement"]
          }
        ],
        "TABLE.ENTER": [
          {
            guard: "isAboveMinView",
            actions: ["setPreviousView"]
          },
          {
            guard: x("isRangePicker", "hasSelectedRange"),
            actions: ["setActiveIndexToStart", "clearDateValue", "setSelectedDate", "setActiveIndexToEnd"]
          },
          // === Grouped transitions (based on `closeOnSelect` and `isOpenControlled`) ===
          {
            guard: x("isRangePicker", "isSelectingEndDate", "closeOnSelect", "isOpenControlled"),
            actions: ["setSelectedDate", "setActiveIndexToStart", "clearHoveredDate", "invokeOnClose"]
          },
          {
            guard: x("isRangePicker", "isSelectingEndDate", "closeOnSelect"),
            target: "focused",
            actions: [
              "setSelectedDate",
              "setActiveIndexToStart",
              "clearHoveredDate",
              "invokeOnClose",
              "focusInputElement"
            ]
          },
          {
            guard: x("isRangePicker", "isSelectingEndDate"),
            actions: ["setSelectedDate", "setActiveIndexToStart", "clearHoveredDate"]
          },
          // ===
          {
            guard: "isRangePicker",
            actions: ["setSelectedDate", "setActiveIndexToEnd", "focusNextDay"]
          },
          {
            guard: x("isMultiPicker", "canSelectDate"),
            actions: ["toggleSelectedDate"]
          },
          {
            guard: "isMultiPicker"
          },
          // === Grouped transitions (based on `closeOnSelect` and `isOpenControlled`) ===
          {
            guard: x("closeOnSelect", "isOpenControlled"),
            actions: ["selectFocusedDate", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: ["selectFocusedDate", "invokeOnClose", "focusInputElement"]
          },
          {
            actions: ["selectFocusedDate"]
          }
          // ===
        ],
        "TABLE.ARROW_RIGHT": [
          {
            guard: "isMonthView",
            actions: ["focusNextMonth"]
          },
          {
            guard: "isYearView",
            actions: ["focusNextYear"]
          },
          {
            actions: ["focusNextDay", "setHoveredDate"]
          }
        ],
        "TABLE.ARROW_LEFT": [
          {
            guard: "isMonthView",
            actions: ["focusPreviousMonth"]
          },
          {
            guard: "isYearView",
            actions: ["focusPreviousYear"]
          },
          {
            actions: ["focusPreviousDay"]
          }
        ],
        "TABLE.ARROW_UP": [
          {
            guard: "isMonthView",
            actions: ["focusPreviousMonthColumn"]
          },
          {
            guard: "isYearView",
            actions: ["focusPreviousYearColumn"]
          },
          {
            actions: ["focusPreviousWeek"]
          }
        ],
        "TABLE.ARROW_DOWN": [
          {
            guard: "isMonthView",
            actions: ["focusNextMonthColumn"]
          },
          {
            guard: "isYearView",
            actions: ["focusNextYearColumn"]
          },
          {
            actions: ["focusNextWeek"]
          }
        ],
        "TABLE.PAGE_UP": {
          actions: ["focusPreviousSection"]
        },
        "TABLE.PAGE_DOWN": {
          actions: ["focusNextSection"]
        },
        "TABLE.HOME": [
          {
            guard: "isMonthView",
            actions: ["focusFirstMonth"]
          },
          {
            guard: "isYearView",
            actions: ["focusFirstYear"]
          },
          {
            actions: ["focusSectionStart"]
          }
        ],
        "TABLE.END": [
          {
            guard: "isMonthView",
            actions: ["focusLastMonth"]
          },
          {
            guard: "isYearView",
            actions: ["focusLastYear"]
          },
          {
            actions: ["focusSectionEnd"]
          }
        ],
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "focused",
            actions: ["invokeOnClose"]
          }
        ],
        "VIEW.TOGGLE": {
          actions: ["setNextView"]
        },
        INTERACT_OUTSIDE: [
          {
            guard: "isOpenControlled",
            actions: ["setActiveIndexToStart", "invokeOnClose"]
          },
          {
            guard: "shouldRestoreFocus",
            target: "focused",
            actions: ["setActiveIndexToStart", "invokeOnClose", "focusTriggerElement"]
          },
          {
            target: "idle",
            actions: ["setActiveIndexToStart", "invokeOnClose"]
          }
        ],
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["setActiveIndexToStart", "invokeOnClose"]
          },
          {
            target: "idle",
            actions: ["setActiveIndexToStart", "invokeOnClose"]
          }
        ]
      }
    }
  },
  implementations: {
    guards: {
      isAboveMinView: ({ context: e, prop: t }) => Fr(e.get("view"), t("minView")),
      isDayView: ({ context: e, event: t }) => (t.view || e.get("view")) === "day",
      isMonthView: ({ context: e, event: t }) => (t.view || e.get("view")) === "month",
      isYearView: ({ context: e, event: t }) => (t.view || e.get("view")) === "year",
      isRangePicker: ({ prop: e }) => e("selectionMode") === "range",
      hasSelectedRange: ({ context: e }) => e.get("value").length === 2,
      isMultiPicker: ({ prop: e }) => e("selectionMode") === "multiple",
      canSelectDate: ({ context: e, prop: t, event: n }) => {
        const a = t("maxSelectedDates");
        if (a == null) return !0;
        const r = e.get("value"), o = n.value ?? e.get("focusedValue");
        return r.some((c) => ee(c, o)) ? !0 : r.length < a;
      },
      shouldRestoreFocus: ({ context: e }) => !!e.get("restoreFocus"),
      isSelectingEndDate: ({ context: e }) => e.get("activeIndex") === 1,
      closeOnSelect: ({ prop: e }) => !!e("closeOnSelect"),
      isOpenControlled: ({ prop: e }) => e("open") != null || !!e("inline"),
      isInteractOutsideEvent: ({ event: e }) => e.previousEvent?.type === "INTERACT_OUTSIDE",
      isInputValueEmpty: ({ event: e }) => e.value.trim() === "",
      shouldFixOnBlur: ({ event: e }) => !!e.fixOnBlur,
      isDayPointerMoveOutsideVisibleMonth: ({ event: e }) => e.cell === "day" && e.outsideRange === !0
    },
    effects: {
      trackPositioning({ context: e, prop: t, scope: n }) {
        if (t("inline")) return;
        e.get("currentPlacement") || e.set("currentPlacement", t("positioning").placement);
        const a = Ln(n);
        return da(a, () => qt(n), {
          ...t("positioning"),
          defer: !0,
          onComplete(o) {
            e.set("currentPlacement", o.placement);
          }
        });
      },
      setupLiveRegion({ scope: e, refs: t }) {
        const n = e.getDoc();
        return t.set("announcer", la({ level: "assertive", document: n })), () => t.get("announcer")?.destroy?.();
      },
      trackDismissableElement({ scope: e, send: t, context: n, prop: a }) {
        return a("inline") ? void 0 : pa(() => Be(e), {
          type: "popover",
          defer: !0,
          layerStyleTargets: [() => qt(e)],
          exclude: [...be(e), Ae(e), Or(e)],
          onInteractOutside(o) {
            n.set("restoreFocus", !o.detail.focusable);
          },
          onDismiss() {
            t({ type: "INTERACT_OUTSIDE" });
          },
          onEscapeKeyDown(o) {
            o.preventDefault(), t({ type: "TABLE.ESCAPE", src: "dismissable" });
          }
        });
      }
    },
    actions: {
      setNextView({ context: e, prop: t }) {
        const n = Hr(e.get("view"), t("minView"), t("maxView"));
        e.set("view", n);
      },
      setPreviousView({ context: e, prop: t }) {
        const n = Br(e.get("view"), t("minView"), t("maxView"));
        e.set("view", n);
      },
      setView({ context: e, event: t }) {
        e.set("view", t.view);
      },
      setRestoreFocus({ context: e }) {
        e.set("restoreFocus", !0);
      },
      announceValueText({ context: e, prop: t, refs: n }) {
        const a = e.get("value"), r = t("locale"), o = t("timeZone");
        let s;
        if (t("selectionMode") === "range") {
          const [c, f] = a;
          c && f ? s = ke(c, f, r, o) : c ? s = ke(c, null, r, o) : f ? s = ke(f, null, r, o) : s = "";
        } else
          s = a.map((c) => ke(c, null, r, o)).filter(Boolean).join(",");
        n.get("announcer")?.announce(s, 3e3);
      },
      announceVisibleRange({ computed: e, refs: t }) {
        const { formatted: n } = e("visibleRangeText");
        t.get("announcer")?.announce(n);
      },
      disableTextSelection({ scope: e }) {
        ya({ target: Be(e), doc: e.getDoc() });
      },
      enableTextSelection({ scope: e }) {
        ma({ doc: e.getDoc(), target: Be(e) });
      },
      focusFirstSelectedDate(e) {
        const { context: t } = e;
        t.get("value").length && S(e, t.get("value")[0]);
      },
      syncInputElement({ scope: e, computed: t }) {
        ue(() => {
          be(e).forEach((a, r) => {
            Me(a, t("valueAsString")[r] || "");
          });
        });
      },
      setFocusedDate(e) {
        const { event: t } = e, n = Array.isArray(t.value) ? t.value[0] : t.value;
        S(e, n);
      },
      setFocusedValueForView(e) {
        const { context: t, event: n } = e;
        S(e, t.get("focusedValue").set({ [t.get("view")]: n.value }));
      },
      focusNextMonth(e) {
        const { context: t } = e;
        S(e, t.get("focusedValue").add({ months: 1 }));
      },
      focusPreviousMonth(e) {
        const { context: t } = e;
        S(e, t.get("focusedValue").subtract({ months: 1 }));
      },
      setDateValue({ context: e, event: t, prop: n }) {
        if (!Array.isArray(t.value)) return;
        const a = t.value.map((r) => Y(r, n("min"), n("max")));
        e.set("value", a);
      },
      clearDateValue({ context: e }) {
        e.set("value", []);
      },
      setSelectedDate(e) {
        const { context: t, event: n } = e, a = Array.from(t.get("value")), r = t.get("activeIndex"), o = a[r], s = Ue(e, n.value ?? t.get("focusedValue"));
        a[r] = lt(o, s), t.set("value", vt(a));
      },
      resetSelection(e) {
        const { context: t, event: n } = e, a = t.get("value")[0], r = Ue(e, n.value ?? t.get("focusedValue"));
        t.set("value", [lt(a, r)]);
      },
      toggleSelectedDate(e) {
        const { context: t, event: n } = e, a = Ue(e, n.value ?? t.get("focusedValue")), r = t.get("value"), o = r.findIndex((s) => ee(s, a));
        if (o === -1) {
          const s = [...r, a];
          t.set("value", Le(s));
        } else {
          const s = Array.from(r);
          s.splice(o, 1), t.set("value", Le(s));
        }
      },
      setHoveredDate({ context: e, event: t }) {
        e.set("hoveredValue", t.value);
      },
      clearHoveredDate({ context: e }) {
        e.set("hoveredValue", null);
      },
      selectFocusedDate({ context: e, computed: t }) {
        const n = Array.from(e.get("value")), a = e.get("activeIndex"), r = n[a], o = e.get("focusedValue").copy();
        n[a] = lt(r, o), e.set("value", vt(n));
        const s = t("valueAsString");
        e.set("inputValue", s[a]);
      },
      focusPreviousDay(e) {
        const { context: t } = e, n = t.get("focusedValue").subtract({ days: 1 });
        S(e, n);
      },
      focusNextDay(e) {
        const { context: t } = e, n = t.get("focusedValue").add({ days: 1 });
        S(e, n);
      },
      focusPreviousWeek(e) {
        const { context: t } = e, n = t.get("focusedValue").subtract({ weeks: 1 });
        S(e, n);
      },
      focusNextWeek(e) {
        const { context: t } = e, n = t.get("focusedValue").add({ weeks: 1 });
        S(e, n);
      },
      focusNextPage(e) {
        const { context: t, computed: n, prop: a } = e, r = In(
          t.get("focusedValue"),
          t.get("startValue"),
          n("visibleDuration"),
          a("locale"),
          a("min"),
          a("max")
        );
        Fe(e, r);
      },
      focusPreviousPage(e) {
        const { context: t, computed: n, prop: a } = e, r = Cn(
          t.get("focusedValue"),
          t.get("startValue"),
          n("visibleDuration"),
          a("locale"),
          a("min"),
          a("max")
        );
        Fe(e, r);
      },
      focusSectionStart(e) {
        const { context: t } = e;
        S(e, t.get("startValue").copy());
      },
      focusSectionEnd(e) {
        const { computed: t } = e;
        S(e, t("endValue").copy());
      },
      focusNextSection(e) {
        const { context: t, event: n, computed: a, prop: r } = e, o = mr(
          t.get("focusedValue"),
          t.get("startValue"),
          n.larger,
          a("visibleDuration"),
          r("locale"),
          r("min"),
          r("max")
        );
        o && Fe(e, o);
      },
      focusPreviousSection(e) {
        const { context: t, event: n, computed: a, prop: r } = e, o = yr(
          t.get("focusedValue"),
          t.get("startValue"),
          n.larger,
          a("visibleDuration"),
          r("locale"),
          r("min"),
          r("max")
        );
        o && Fe(e, o);
      },
      focusNextYear(e) {
        const { context: t } = e, n = t.get("focusedValue").add({ years: 1 });
        S(e, n);
      },
      focusPreviousYear(e) {
        const { context: t } = e, n = t.get("focusedValue").subtract({ years: 1 });
        S(e, n);
      },
      focusNextDecade(e) {
        const { context: t } = e, n = t.get("focusedValue").add({ years: 10 });
        S(e, n);
      },
      focusPreviousDecade(e) {
        const { context: t } = e, n = t.get("focusedValue").subtract({ years: 10 });
        S(e, n);
      },
      clearFocusedDate(e) {
        const { context: t, prop: n } = e, a = t.get("focusedValue").calendar;
        S(e, $e(n("timeZone"), a));
      },
      focusPreviousMonthColumn(e) {
        const { context: t, event: n } = e, a = t.get("focusedValue").subtract({ months: n.columns });
        S(e, a);
      },
      focusNextMonthColumn(e) {
        const { context: t, event: n } = e, a = t.get("focusedValue").add({ months: n.columns });
        S(e, a);
      },
      focusPreviousYearColumn(e) {
        const { context: t, event: n } = e, a = t.get("focusedValue").subtract({ years: n.columns });
        S(e, a);
      },
      focusNextYearColumn(e) {
        const { context: t, event: n } = e, a = t.get("focusedValue").add({ years: n.columns });
        S(e, a);
      },
      focusFirstMonth(e) {
        const { context: t } = e, n = t.get("focusedValue"), a = n.calendar.getMinimumMonthInYear?.(n) ?? 1;
        S(e, n.set({ month: a }));
      },
      focusLastMonth(e) {
        const { context: t } = e, n = t.get("focusedValue"), a = n.calendar.getMonthsInYear(n);
        S(e, n.set({ month: a }));
      },
      focusFirstYear(e) {
        const { context: t } = e, n = fe(t.get("focusedValue").year), a = t.get("focusedValue").set({ year: n[0] });
        S(e, a);
      },
      focusLastYear(e) {
        const { context: t } = e, n = fe(t.get("focusedValue").year), a = t.get("focusedValue").set({ year: n[n.length - 1] });
        S(e, a);
      },
      setActiveIndex({ context: e, event: t }) {
        e.set("activeIndex", t.index);
      },
      setActiveIndexToEnd({ context: e }) {
        e.set("activeIndex", 1);
      },
      setActiveIndexToStart({ context: e }) {
        e.set("activeIndex", 0);
      },
      focusActiveCell({ scope: e, context: t, event: n }) {
        n.src !== "input.click" && ue(() => {
          const a = t.get("view");
          Kt(e, a)?.focus({ preventScroll: !0 });
        });
      },
      focusActiveCellIfNeeded({ scope: e, context: t, event: n }) {
        n.focus && ue(() => {
          const a = t.get("view");
          Kt(e, a)?.focus({ preventScroll: !0 });
        });
      },
      setHoveredValueIfKeyboard({ context: e, event: t, prop: n }) {
        !t.type.startsWith("TABLE.ARROW") || n("selectionMode") !== "range" || e.get("activeIndex") === 0 || e.set("hoveredValue", e.get("focusedValue").copy());
      },
      focusTriggerElement({ scope: e }) {
        ue(() => {
          Ae(e)?.focus({ preventScroll: !0 });
        });
      },
      focusFirstInputElement({ scope: e, event: t }) {
        t.focus !== !1 && ue(() => {
          const [n] = be(e);
          (n ?? Ae(e))?.focus({ preventScroll: !0 });
        });
      },
      focusInputElement({ scope: e }) {
        ue(() => {
          const t = be(e);
          if (t.length === 0) {
            Ae(e)?.focus({ preventScroll: !0 });
            return;
          }
          const n = t.findLastIndex((o) => o.value !== ""), a = Math.max(n, 0), r = t[a];
          r?.focus({ preventScroll: !0 }), r?.setSelectionRange(r.value.length, r.value.length);
        });
      },
      syncMonthSelectElement({ scope: e, context: t }) {
        const n = Pr(e);
        Me(n, t.get("startValue").month.toString());
      },
      syncYearSelectElement({ scope: e, context: t }) {
        const n = Mr(e);
        Me(n, t.get("startValue").year.toString());
      },
      setInputValue({ context: e, event: t }) {
        e.get("activeIndex") === t.index && e.set("inputValue", t.value);
      },
      syncInputValue({ scope: e, context: t, event: n }) {
        queueMicrotask(() => {
          const a = be(e), r = n.index ?? t.get("activeIndex");
          Me(a[r], t.get("inputValue"));
        });
      },
      focusParsedDate(e) {
        const { event: t, prop: n } = e;
        if (t.index == null) return;
        const r = n("parse")(t.value, { locale: n("locale"), timeZone: n("timeZone") });
        !r || !Jt(r) || S(e, r);
      },
      selectParsedDate({ context: e, event: t, prop: n }) {
        if (t.index == null) return;
        let r = n("parse")(t.value, { locale: n("locale"), timeZone: n("timeZone") });
        if ((!r || !Jt(r)) && t.value && (r = e.get("focusedValue").copy()), !r) return;
        r = Y(r, n("min"), n("max"));
        const o = Array.from(e.get("value"));
        o[t.index] = r, e.set("value", o);
        const s = Ne(o, n);
        e.set("inputValue", s[t.index]);
      },
      resetView({ context: e }) {
        e.set("view", e.initial("view"));
      },
      setStartValue({ context: e, computed: t, prop: n }) {
        const a = e.get("focusedValue");
        if (!W(a, e.get("startValue"), t("endValue"))) return;
        const o = Ht(a, "start", { months: n("numOfMonths") }, n("locale"));
        e.set("startValue", o);
      },
      invokeOnOpen({ prop: e, context: t }) {
        e("inline") || e("onOpenChange")?.({ open: !0, value: t.get("value") });
      },
      invokeOnClose({ prop: e, context: t }) {
        e("inline") || e("onOpenChange")?.({ open: !1, value: t.get("value") });
      },
      invokeOnVisibleRangeChange({ prop: e, context: t, computed: n }) {
        e("onVisibleRangeChange")?.({
          view: t.get("view"),
          visibleRange: n("visibleRange")
        });
      },
      toggleVisibility({ event: e, send: t, prop: n }) {
        t({ type: n("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE", previousEvent: e });
      }
    }
  }
}), Ue = (e, t) => {
  const { context: n, prop: a } = e, r = n.get("view");
  let o = typeof t == "number" ? n.get("focusedValue").set({ [r]: t }) : t;
  return Wr((s) => {
    Yr(s, a("minView")) && (o = o.set({ [s]: s === "day" ? 1 : 0 }));
  }), o;
}, lt = (e, t) => {
  if (!e || !("hour" in e))
    return t;
  const n = "timeZone" in e;
  let a = t;
  return "hour" in t || (n ? a = fn(B(t), e.timeZone) : a = B(t)), a.set({
    hour: e.hour,
    minute: e.minute,
    second: e.second,
    millisecond: e.millisecond
  });
};
function S(e, t) {
  const { context: n, prop: a, computed: r } = e;
  if (!t) return;
  const o = Ue(e, t);
  if (ee(n.get("focusedValue"), o)) return;
  const c = Te(r("visibleDuration"), a("locale"), a("min"), a("max"))({
    focusedDate: o,
    startDate: n.get("startValue")
  });
  n.set("startValue", c.startDate), n.set("focusedValue", c.focusedDate);
}
function Fe(e, t) {
  const { context: n } = e;
  n.set("startValue", t.startDate);
  const a = n.get("focusedValue");
  ee(a, t.focusedDate) || n.set("focusedValue", t.focusedDate);
}
const M = jn.date_picker, Qt = [String, Array], Nn = {
  id: String,
  name: String,
  /** ISO dates ("2026-01-31"): a string for "single", otherwise an array. */
  modelValue: Qt,
  defaultValue: Qt,
  selectionMode: { type: String, default: "single" },
  min: String,
  max: String,
  locale: { type: String, default: "en-US" },
  disabled: Boolean,
  readOnly: Boolean
}, Fn = { "update:modelValue": (e) => !0, "update:open": (e) => !0 }, Xt = (e) => e === void 0 ? void 0 : (Array.isArray(e) ? e : [e]).filter(Boolean).map((t) => gt(t));
function Yn(e, t, n) {
  return ia(jr, Gr, () => ({
    id: e.id,
    inline: n,
    locale: e.locale,
    selectionMode: e.selectionMode,
    value: Xt(e.modelValue),
    defaultValue: Xt(e.defaultValue),
    min: e.min ? gt(e.min) : void 0,
    max: e.max ? gt(e.max) : void 0,
    disabled: e.disabled,
    readOnly: e.readOnly,
    onValueChange: ({ value: a }) => {
      const r = a.map(String);
      t("update:modelValue", e.selectionMode === "single" ? r[0] ?? "" : r);
    },
    onOpenChange: ({ open: a }) => t("update:open", a)
  })).api;
}
function Hn(e, t) {
  if (!e.name) return [];
  const n = t.value.value.map(String), a = (r, o = "") => w("input", { type: "hidden", name: r, value: o, disabled: e.disabled });
  return e.selectionMode === "range" ? [a(`${e.name}[start]`, n[0]), a(`${e.name}[end]`, n[1])] : e.selectionMode === "multiple" ? n.map((r) => a(`${e.name}[]`, r)) : [a(e.name, n[0])];
}
function Bn(e) {
  const { view: t } = e.value, n = t === "day" ? e.value.visibleRangeText.start : t === "month" ? String(e.value.visibleRange.start.year) : `${e.value.getDecade().start} – ${e.value.getDecade().end}`, a = e.value.getViewTriggerProps({ view: t }), r = w("div", O(e.value.getViewControlProps({ view: t }), { class: M.view_control.base }), [
    w("button", O(e.value.getPrevTriggerProps({ view: t }), { class: M.nav_button.base }), [qn()]),
    w("button", O(a, { "aria-label": `${n}. ${a["aria-label"]}`, class: M.view_trigger.base }), n),
    w("button", O(e.value.getNextTriggerProps({ view: t }), { class: M.nav_button.base }), [Jn()])
  ]), o = O(e.value.getTableProps({ view: t }), { key: t, class: "w-full border-collapse" });
  if (t === "day")
    return [r, w("table", o, [
      w("thead", e.value.getTableHeadProps({ view: t }), [
        w("tr", e.value.weekDays.map((c) => w("th", { key: c.long, scope: "col", "aria-label": c.long, class: M.week_day.base }, c.narrow)))
      ]),
      w("tbody", e.value.weeks.map((c) => w("tr", { key: String(c[0]) }, c.map((f) => w("td", O(e.value.getDayTableCellProps({ value: f }), { key: String(f), class: M.day_cell.base }), [
        w("button", O({ type: "button" }, Kr(e, f), { class: M.day.base }), String(f.day))
      ])))))
    ])];
  const s = t === "month" ? e.value.getMonthsGrid({ columns: 4, format: "short" }) : e.value.getYearsGrid({ columns: 4 });
  return [r, w("table", o, [
    w("tbody", s.map((c, f) => w("tr", { key: f }, c.map((h) => {
      const [v, y] = t === "month" ? [e.value.getMonthTableCellProps(h), e.value.getMonthTableCellTriggerProps(h)] : [e.value.getYearTableCellProps(h), e.value.getYearTableCellTriggerProps(h)];
      return w("td", O(v, { key: h.value, class: "p-0 text-center" }), [
        w("button", O({ type: "button" }, y, { class: [M.day.base, "w-14"] }), h.label)
      ]);
    }))))
  ])];
}
const Kr = (e, t) => e.value.getDayTableCellTriggerProps({ value: t }), co = zt("Calendar", "div", {
  recipe: M.calendar,
  props: Nn,
  emits: Fn,
  setup(e, { emit: t }) {
    const n = Yn(e, t, !0);
    return () => ({ attrs: n.value.getRootProps(), children: [...Bn(n), ...Hn(e, n)] });
  }
}), uo = zt("DatePicker", "div", {
  recipe: M.root,
  props: { ...Nn, ...oa, placeholder: String },
  emits: Fn,
  setup(e, { attrs: t, emit: n }) {
    const a = Yn(e, n, !1), r = Qn(() => e.portal), o = sa();
    return () => {
      const s = e.selectionMode === "single" ? o(a.value.getInputProps()) : { readonly: !0, disabled: e.disabled, value: a.value.valueAsString.filter(Boolean).join(e.selectionMode === "range" ? " – " : ", "), onClick: () => a.value.setOpen(!0) };
      return {
        forwarded: ["aria-label"],
        attrs: a.value.getRootProps(),
        children: [
          w("div", O(a.value.getControlProps(), { class: M.control.base }), [
            w("input", O({ type: "text" }, s, { placeholder: e.placeholder, "aria-label": t["aria-label"] ?? "Choose date", class: M.input.base })),
            w("button", O(a.value.getTriggerProps(), { "aria-label": "Open calendar", class: M.trigger.base }), [Kn("h-[18px] w-[18px]")])
          ]),
          ...Hn(e, a),
          r(
            w("div", O(a.value.getPositionerProps(), { class: M.positioner.base }), [
              w("div", O(a.value.getContentProps(), Xn(a.value.open), { "aria-label": "Calendar", class: M.content.base }), Bn(a))
            ])
          )
        ]
      };
    };
  }
});
export {
  co as C,
  uo as D
};
