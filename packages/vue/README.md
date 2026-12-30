# Wabi for Vue (experimental)

Vue 3 version of [Wabi](https://github.com/wabikit/wabi), with all 49 components.
Behavior comes from Zag.js, styles from the same recipes and themes as the Rails
gem. This is an alpha: names and props may still change.

```bash
npm install @wabikit/vue
```

It needs Vue 3.5 and Tailwind CSS 4.

```css
@import "tailwindcss";
@import "@wabikit/vue/styles.css";
@import "@wabikit/vue/themes/rose.css"; /* optional, then set data-theme="rose" */
```

```vue
<Dialog v-model:open="open" v-slot="{ close }">
  <DialogTrigger>Delete account</DialogTrigger>
  <DialogContent alert>
    <DialogTitle>Delete account</DialogTitle>
    <DialogFooter>
      <DialogCancel>Cancel</DialogCancel>
      <DialogAction appearance="destructive" @click="close">Delete</DialogAction>
    </DialogFooter>
  </DialogContent>
</Dialog>

<Select v-model="fruit" :items="[{ value: 'apple', label: 'Apple' }]" name="fruit">
  <SelectTrigger aria-label="Fruit"><SelectValue /></SelectTrigger>
  <SelectContent><SelectItem value="apple" /></SelectContent>
</Select>
```

## Conventions

- Parts keep their Rails names: `Accordion`, `AccordionItem`... `playground/pages`
  in the repository has a working example of each component.
- State uses `v-model`: `v-model` for values, `v-model:open` for overlays,
  `v-model:checked`, `v-model:selected`, `v-model:page`, `v-model:size` where they
  apply. Without it components keep their own state, starting at `default-value`,
  `default-open`...
- `name` submits the value with the surrounding form, with the Rails param names
  (`tags[]`, `price[min]`, `trip[start]`).
- Your classes, attributes and listeners reach the element and win over the
  recipe; calling `preventDefault()` in a listener skips the built-in behavior.
- `as` swaps the element or component: `<DialogTrigger :as="Button" appearance="outline">`.
- Toasts: render `<Toaster />` once, then call `toast({ title: "Saved" })`.

Differences from Rails: `ToggleGroup` and `Accordion` take `multiple` instead of
`type`; the remote `url` of `Combobox` is `:filter="false"` plus `@search`.

## Development

```bash
pnpm install
pnpm dev         # playground at http://localhost:5188
pnpm typecheck && pnpm test && pnpm test:e2e && pnpm build
pnpm sync        # after core/recipes changes, see core/README.md in the repository
```
