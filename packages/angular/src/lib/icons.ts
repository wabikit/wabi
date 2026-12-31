import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core"

const PATHS = {
  check: ["M20 6 9 17l-5-5"],
  chevronDown: ["m6 9 6 6 6-6"],
  chevronRight: ["m9 18 6-6-6-6"],
  dot: ["M12 12h.01"],
}

@Component({
  selector: "svg[wabiIcon]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "aria-hidden": "true", focusable: "false", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    "stroke-linecap": "round", "stroke-linejoin": "round", "[attr.stroke-width]": "wabiIcon() === 'dot' ? 12 : 2",
  },
  template: `@for (d of paths(); track d) { <svg:path [attr.d]="d" /> }`,
})
export class Icon {
  readonly wabiIcon = input.required<keyof typeof PATHS>()
  protected readonly paths = computed(() => PATHS[this.wabiIcon()])
}
