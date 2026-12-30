function r(e) {
  if (!e) return !1;
  try {
    return e.selectionStart === 0 && e.selectionEnd === 0;
  } catch {
    return e.value === "";
  }
}
function n(e) {
  if (e)
    try {
      if (e.ownerDocument.activeElement !== e) return;
      const t = e.value.length;
      e.setSelectionRange(t, t);
    } catch {
    }
}
export {
  r as i,
  n as s
};
