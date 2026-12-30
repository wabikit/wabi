import { T as o } from "./tree-view-4nSjKTLr.js";
import { d as i, o as s, c as n, u as t, r } from "./mount-DUhP2Rd4.js";
const p = /* @__PURE__ */ i({
  __name: "checkboxes",
  setup(d) {
    const a = [
      { value: "src", label: "src", icon: "folder", children: [
        { value: "main", label: "main.ts", icon: "file" },
        { value: "lib", label: "lib", icon: "folder", children: [
          { value: "util", label: "util.ts", icon: "file" }
        ] }
      ] },
      { value: "readme", label: "README.md", icon: "file" }
    ], e = r(["main"]);
    return (u, l) => (s(), n(t(o), {
      checked: e.value,
      "onUpdate:checked": l[0] || (l[0] = (c) => e.value = c),
      items: a,
      label: "Files to export",
      "selection-mode": "multiple",
      "with-checkboxes": "",
      "default-expanded": ["src"],
      class: "max-w-xs"
    }, null, 8, ["checked"]));
  }
});
export {
  p as default
};
