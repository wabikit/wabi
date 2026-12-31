# Wabi for Leptos

Leptos version of [Wabi](https://github.com/wabikit/wabi). Styles come from the
same recipes and themes as the Rails gem and the Vue and Angular packages.
Behavior comes from Zag.js: the crate includes it as one JavaScript file per
component, and the browser loads only those that your app uses.

This is an alpha: it has the 49 components, and names may still change.
Live examples and every prop are at [wabikit.dev/docs/leptos](https://wabikit.dev/docs/leptos).

```bash
cargo add wabikit-leptos --features csr
```

It needs Leptos 0.8, Rust 1.88 and Tailwind CSS 4. Turn on the same feature as in
Leptos: `csr`, `hydrate` or `ssr`.

Copy [`styles/wabi.css`](styles/wabi.css) into your project, and a theme from
`styles/themes` if you want one:

```css
@import "tailwindcss";
@import "./wabi.css";
@import "./rose.css"; /* optional, then set data-theme="rose" on <html> */
```

```rust,ignore
use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
fn Profile() -> impl IntoView {
    let open = RwSignal::new(false);
    let fruit = RwSignal::new(String::new());
    let fruits = vec![SelectOption::new("apple", "Apple"), SelectOption::new("kiwi", "Kiwi")];
    view! {
        <Dialog open>
            <DialogTrigger appearance=ButtonAppearance::Outline>"Edit profile"</DialogTrigger>
            <DialogContent>
                <DialogTitle>"Edit profile"</DialogTitle>
                <DialogFooter>
                    <DialogCancel>"Cancel"</DialogCancel>
                    <DialogAction on:click=move |_| open.set(false)>"Save"</DialogAction>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <Select items=fruits value=fruit name="fruit">
            <SelectTrigger attr:aria-label="Fruit"><SelectValue /></SelectTrigger>
            <SelectContent>
                <SelectItem value="apple" />
                <SelectItem value="kiwi" />
            </SelectContent>
        </Select>
    }
}
```

## With Trunk

Trunk builds the files in, but it also preloads the ones your app does not use.
Say in `Trunk.toml` what to preload:

```toml
[build]
pattern_preload = '<link rel="modulepreload" href="{base}{js}"><link rel="preload" href="{base}{wasm}" as="fetch" type="application/wasm" crossorigin>'
```

## Conventions

- `open`, `value` and `checked` are two-way. Pass an `RwSignal`, a
  `(ReadSignal, WriteSignal)` pair, or a plain value to only set the start.
- `Slider`, `Calendar` and `DatePicker` take one value or a `Vec` of them.
- Dates are ISO strings: `"2026-01-31"`.
- `show_toast("Saved")` works anywhere in the browser once the page has a `<Toaster />`.
- `class` wins over the built-in classes. Other attributes go on with `attr:`,
  and on an overlay's content part they land on the content itself.
- Your `on:` listeners run first: `prevent_default()` skips the built-in behavior.
- Overlays move under `<body>` once the page runs. Set `portal=false` on the root
  to keep them in place.
- Server rendering and hydration work.

## Development

```bash
pnpm install --ignore-workspace
pnpm sync       # after a change in core/, registry/themes/, js/ or a class
pnpm dev        # the test page, on http://localhost:5191
pnpm examples   # after a change in examples/ or in a prop, for the docs site
pnpm test:e2e   # every test on a client page and on a hydrated one
cargo test --features ssr --lib
```

It needs the `wasm32-unknown-unknown` target and [Trunk](https://trunkrs.dev).
