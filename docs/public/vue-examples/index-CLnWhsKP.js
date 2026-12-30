var i = "__live-region__", r = "__live-region-debug__", f = "position:fixed;inset-inline:0;bottom:0;z-index:2147483647;padding:12px 16px;background:black;color:white;font-size:14px;line-height:20px;text-align:center;pointer-events:none;";
function _(s = {}) {
  const { level: d = "polite", document: t = document, root: c, delay: u = 0, debug: g = !1 } = s, p = t.defaultView ?? window, l = c ?? t.body;
  function b() {
    if (!g) return;
    let e = t.getElementById(r);
    return e || (e = t.createElement("div"), e.id = r, e.dataset.liveAnnouncerDebug = "true", e.setAttribute("aria-hidden", "true"), e.style.cssText = f, l.appendChild(e), e);
  }
  function v(e, o) {
    t.getElementById(i)?.remove(), o = o ?? u;
    const n = t.createElement("span");
    n.id = i, n.dataset.liveAnnouncer = "true";
    const x = d !== "assertive" ? "status" : "alert";
    n.setAttribute("aria-live", d), n.setAttribute("role", x), Object.assign(n.style, {
      border: "0",
      clip: "rect(0 0 0 0)",
      height: "1px",
      margin: "-1px",
      overflow: "hidden",
      padding: "0",
      position: "absolute",
      width: "1px",
      whiteSpace: "nowrap",
      wordWrap: "normal"
    }), l.appendChild(n), p.setTimeout(() => {
      if (!n.isConnected) return;
      n.textContent = e;
      const a = b();
      a && (a.textContent = e);
    }, o);
  }
  function m() {
    t.getElementById(i)?.remove(), t.getElementById(r)?.remove();
  }
  return {
    announce: v,
    destroy: m,
    toJSON() {
      return i;
    }
  };
}
export {
  _ as c
};
