import { p as e, r as a } from "./part-cHHYRMjU.js";
const r = a.card, d = e("Card", "div", { recipe: r.root }), i = e("CardHeader", "div", { recipe: r.header }), s = e("CardTitle", "h3", {
  recipe: r.title,
  props: {
    /** Heading level, 1 to 6. */
    level: { type: Number, default: 3 }
  },
  setup: (t) => () => ({ tag: `h${Math.min(6, Math.max(1, t.level))}` })
}), c = e("CardDescription", "p", { recipe: r.description }), p = e("CardContent", "div", { recipe: r.content }), n = e("CardFooter", "div", { recipe: r.footer });
export {
  i as C,
  s as a,
  c as b,
  p as c,
  n as d,
  d as e
};
