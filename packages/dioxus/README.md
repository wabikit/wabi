# Wabi for Dioxus

Dioxus version of [Wabi](https://github.com/wabikit/wabi). Styles come from the
same recipes and themes as the Rails gem and the Vue, Angular and Leptos packages.
Behavior comes from Zag.js: the crate includes it as one JavaScript file per
component, and an app only gets those that it uses.

This is an alpha: it has the 49 components, and names may still change.
Live examples and every prop are at [wabikit.dev/docs/dioxus](https://wabikit.dev/docs/dioxus).

```bash
cargo add wabikit-dioxus
```

It needs Dioxus 0.7, Rust 1.88 and Tailwind CSS 4, and runs on the web: in the
browser alone, or rendered by a fullstack server. Desktop and mobile do not work
yet, because there Rust cannot call JavaScript this way.

Copy [`styles/wabi.css`](styles/wabi.css) into your project, and a theme from
`styles/themes` if you want one:

```css
@import "tailwindcss";
@import "./wabi.css";
@import "./rose.css"; /* optional, then set data-theme="rose" on <html> */
```

```rust,no_run
use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
fn Profile() -> Element {
    let mut open = use_signal(|| false);
    let fruit = use_signal(String::new);
    let fruits = vec![SelectOption::new("apple", "Apple"), SelectOption::new("kiwi", "Kiwi")];
    rsx! {
        Dialog { open,
            DialogTrigger { appearance: ButtonAppearance::Outline, "Edit profile" }
            DialogContent {
                DialogTitle { "Edit profile" }
                DialogFooter {
                    DialogCancel { "Cancel" }
                    DialogAction { onclick: move |_| open.set(false), "Save" }
                }
            }
        }

        Select { items: fruits, value: fruit, name: "fruit",
            SelectTrigger { aria_label: "Fruit", SelectValue {} }
            SelectContent {
                SelectItem { value: "apple" }
                SelectItem { value: "kiwi" }
            }
        }
    }
}
```

## Conventions

- `open`, `value` and `checked` are two-way. Pass a `Signal`, a
  `(ReadSignal, Callback)` pair, or a plain value to only set the start.
- Slider, Calendar and DatePicker take one value, or a `Vec` for a range or several.
  Dates are ISO text: `"2026-01-31"`.
- A `name` submits the value with a form. FileUpload gives you `web_sys::File`s.
- `show_toast("Saved")` works in any event, task or effect once the page has a
  `Toaster {}`.
- `class` wins over the built-in classes. Other attributes go on as usual, and on an
  overlay's content part they land on the content itself.
- Your `onclick` on a trigger or a close button runs first: `prevent_default()`
  skips the built-in behavior.
- Overlays move to the end of the app's root element once the page runs. Set
  `portal: false` on the root to keep them in place.

## Development

The JavaScript and the generators live in [`../leptos`](../leptos), and
[`js/machine.ts`](js/machine.ts) adapts them to Dioxus.

```bash
(cd ../leptos && pnpm install --ignore-workspace)
pnpm install --ignore-workspace
pnpm sync       # after a change in core/, registry/themes/, js/ or a class
pnpm dev        # the test page, on http://localhost:5193
pnpm examples   # after a change in examples/ or in a prop, for the docs site
pnpm test:e2e   # every test on a client page and on a hydrated one
cargo test
```

It needs the `wasm32-unknown-unknown` target and `dx`, the
[Dioxus CLI](https://dioxuslabs.com/learn/0.7/getting_started). The examples of the
docs site also need [Trunk](https://trunkrs.dev).
