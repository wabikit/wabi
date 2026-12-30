import { h } from "vue"

const icon =
  (paths: string[], attrs: Record<string, unknown> = {}) =>
  (className = "h-4 w-4") =>
    h(
      "svg",
      {
        "aria-hidden": "true", focusable: "false", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
        "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", class: className, ...attrs,
      },
      paths.map((d) => h("path", { d })),
    )

export const checkIcon = icon(["M20 6 9 17l-5-5"])
export const chevronDown = icon(["m6 9 6 6 6-6"])
export const chevronUp = icon(["m18 15-6-6-6 6"])
export const chevronLeft = icon(["m15 18-6-6 6-6"])
export const chevronRight = icon(["m9 18 6-6-6-6"])
export const sortIcon = icon(["m8 9 4-4 4 4", "m16 15-4 4-4-4"])
export const closeIcon = icon(["M18 6 6 18", "m6 6 12 12"])
export const calendarIcon = icon(["M8 2v4", "M16 2v4", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "M3 10h18"])
export const panelIcon = icon(["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "M9 3v18"])
export const folderIcon = icon(["M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"])
export const folderOpenIcon = icon(["m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"])
export const fileIcon = icon(["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", "M14 2v4a2 2 0 0 0 2 2h4"])
export const dotsIcon = icon(["M12 12h.01", "M19 12h.01", "M5 12h.01"], { "stroke-width": 3 })
export const dotIcon = icon(["M12 12h.01"], { "stroke-width": 12 })
