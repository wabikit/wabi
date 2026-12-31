# Wabi for Angular (experimental)

Angular version of [Wabi](https://github.com/wabikit/wabi), with all 49
components. Behavior comes from Zag.js, styles from the same recipes and themes
as the Rails gem and the Vue package. This is an alpha: names and inputs may
still change.

```bash
npm install @wabikit/angular
```

It needs Angular 22 and Tailwind CSS 4. The docs, with live examples, are at
[wabikit.dev/docs/angular](https://wabikit.dev/docs/angular).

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
- State is two-way: `[(open)]`, `[(value)]`, `[(checked)]`. A few have their own
  name: `[(pressed)]` in Toggle, `[(files)]` in FileUpload, `[(selected)]` in
  DataTable, `[(expanded)] [(selected)] [(checked)]` in TreeView. Without a binding the
  component keeps its own. For a fixed starting value write `[open]="true"`.
- Form controls also work with `ngModel` and reactive forms, and submit with a
  plain form when they have a `name`.
- Several parts fill themselves in when left empty: `<ul wabiComboboxContent></ul>`
  renders every item, `<div wabiRatingGroup></div>` every star.
- Toasts are a service: put `<div wabiToaster></div>` near the root and call
  `inject(WabiToast).show({ title: "Saved" })`.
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
pnpm release     # check, build and publish dist to npm as an alpha
pnpm examples    # rebuild the examples and tables of the docs site
pnpm sync        # after core/recipes changes, see core/README.md in the repository
```
