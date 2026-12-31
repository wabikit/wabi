import { T as i } from "./tree-view-BSmi4qnm.js";
import { d as n, c as t, u as c, r as o, o as r } from "./mount-DdHNcGDJ.js";
const p = /* @__PURE__ */ n({
  __name: "basic",
  setup(d) {
    const a = [
      { value: "src", label: "src", icon: "folder", children: [
        { value: "main", label: "main.ts", icon: "file" },
        { value: "lib", label: "lib", icon: "folder", children: [
          { value: "util", label: "util.ts", icon: "file" }
        ] }
      ] },
      { value: "readme", label: "README.md", icon: "file" }
    ], e = o([]);
    return (u, l) => (r(), t(c(i), {
      selected: e.value,
      "onUpdate:selected": l[0] || (l[0] = (s) => e.value = s),
      items: a,
      label: "Files",
      "default-expanded": ["src"],
      class: "max-w-xs"
    }, null, 8, ["selected"]));
  }
});
export {
  p as default
};
