# Wabi core

Framework-neutral data shared by every Wabi implementation.

- `recipes/*.json`: base classes, variants and defaults per component part.
  **Generated** from the Phlex components in `registry/`; do not edit.
- `parts.yml`: classes written inline in the Phlex templates, which cannot be
  introspected. Extraction fails if one stops matching its Ruby source.

Themes are not copied here: they live in `registry/themes/`.

After changing a component's classes in `registry/`:

```bash
BUNDLE_GEMFILE=registry/Gemfile bundle exec ruby core/bin/extract
(cd packages/vue && pnpm sync)
(cd packages/angular && pnpm sync)
(cd packages/leptos && pnpm sync)
(cd packages/dioxus && pnpm sync)
```
