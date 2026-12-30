import { p as t, r as a } from "./part-DqKFxthf.js";
const o = { modelValue: [String, Number], invalid: Boolean }, r = { "update:modelValue": (e) => !0 }, l = (e, { emit: p }) => () => ({
  attrs: {
    value: e.modelValue,
    "aria-invalid": e.invalid ? "true" : void 0,
    onInput: (u) => p("update:modelValue", u.target.value)
  }
}), n = t("Input", "input", { recipe: a.input.root, props: o, emits: r, defaults: { type: "text" }, setup: l }), s = t("Textarea", "textarea", { recipe: a.textarea.root, props: o, emits: r, setup: l }), d = t("Label", "label", { recipe: a.label.root });
export {
  n as I,
  d as L,
  s as T
};
