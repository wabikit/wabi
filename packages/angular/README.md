# Wabi for Angular (in progress)

Angular version of [Wabi](https://github.com/wabikit/wabi). Behavior comes from
Zag.js, styles from the same recipes and themes as the Rails gem and the Vue
package. Not on npm yet.

Ready: Button, Checkbox, Dialog, AlertDialog, Drawer, DropdownMenu, ContextMenu,
Select. It needs Angular 22 and Tailwind CSS 4.

```css
@import "tailwindcss";
@import "@wabikit/angular/styles.css";
@import "@wabikit/angular/themes/rose.css"; /* optional, then set data-theme="rose" */
```

```html
<div wabiDialog [(open)]="open">
  <button wabiDialogTrigger wabiButton appearance="outline">Edit profile</button>
  <div wabiDialogContent>
    <h2 wabiDialogTitle>Edit profile</h2>
    <div wabiDialogFooter>
      <button wabiDialogCancel>Cancel</button>
      <button wabiDialogAction (click)="save()">Save</button>
    </div>
  </div>
</div>

<div wabiSelect [items]="fruits" [(value)]="fruit" name="fruit">
  <button wabiSelectTrigger aria-label="Fruit"><span wabiSelectValue></span></button>
  <div wabiSelectContent><li wabiSelectItem value="apple"></li></div>
</div>
```

## Conventions

- Every part is an attribute on an element you write, named like the Rails part
  with a `wabi` prefix. Several can share one element, like the trigger above.
- State is two-way: `[(open)]`, `[(value)]`, `[(checked)]`. Without a binding the
  component keeps its own. For a fixed starting value write `[open]="true"`.
- Checkbox and Select also work with `ngModel` and reactive forms, and submit
  with a plain form when they have a `name`.
- Your classes win over the recipe. Your listeners run first: calling
  `preventDefault()` skips the built-in behavior.
- Overlays move under `<body>` after the first render. Set `[portal]="false"` on
  the root to keep them in place.
- Server rendering and hydration work.

## Development

```bash
pnpm install
pnpm dev         # playground at http://localhost:5189
pnpm typecheck && pnpm test:e2e && pnpm build
pnpm sync        # after core/recipes changes, see core/README.md in the repository
```
