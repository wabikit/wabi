import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core"

const PATHS = {
  check: ["M20 6 9 17l-5-5"],
  chevronDown: ["m6 9 6 6 6-6"],
  chevronUp: ["m18 15-6-6-6 6"],
  chevronLeft: ["m15 18-6-6 6-6"],
  chevronRight: ["m9 18 6-6-6-6"],
  sort: ["m8 9 4-4 4 4", "m16 15-4 4-4-4"],
  calendar: ["M8 2v4", "M16 2v4", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "M3 10h18"],
  panel: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "M9 3v18"],
  folder: ["M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"],
  folderOpen: ["m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"],
  file: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", "M14 2v4a2 2 0 0 0 2 2h4"],
  dots: ["M12 12h.01", "M19 12h.01", "M5 12h.01"],
  dot: ["M12 12h.01"],
}
const WIDTHS: Partial<Record<keyof typeof PATHS, number>> = { dots: 3, dot: 12 }

@Component({
  selector: "svg[wabiIcon]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "aria-hidden": "true", focusable: "false", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    "stroke-linecap": "round", "stroke-linejoin": "round", "[attr.stroke-width]": "width()",
  },
  template: `@for (d of paths(); track d) { <svg:path [attr.d]="d" /> }`,
})
export class Icon {
  readonly wabiIcon = input.required<keyof typeof PATHS>()
  protected readonly width = computed(() => WIDTHS[this.wabiIcon()] ?? 2)
  protected readonly paths = computed(() => PATHS[this.wabiIcon()])
}
