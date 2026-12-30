Rails.application.routes.draw do
  root "pages#home"
  get "/preview",                     to: "pages#preview"
  get "/docs/getting-started",        to: "pages#getting_started", as: :getting_started_doc
  get "/docs/philosophy",             to: "pages#philosophy",      as: :philosophy_doc
  get "/docs/theming",                to: "pages#theming",         as: :theming_doc
  get "/docs/themes",                 to: "pages#themes"
  get "/docs/components",                      to: "components#index", as: :component_index
  get "/docs/components/combobox/search",      to: "components#combobox_search", as: :combobox_search
  get "/docs/components/:name",                to: "components#show",  as: :component_doc,
      constraints: { name: /[a-z][a-z0-9_]*/ }

  scope "/docs/vue", as: :vue do
    get "/",                to: redirect("/docs/vue/getting-started"), as: :docs
    get "/getting-started", to: "vue_docs#getting_started"
    get "/conventions",     to: "vue_docs#conventions"
    get "/theming",         to: "vue_docs#theming"
    get "/components",      to: "vue_docs#components"
    get "/components/:name", to: "vue_docs#component", constraints: { name: /[a-z][a-z0-9_]*/ }
  end
  # Frameworks without a library yet
  get "/docs/:framework", to: "pages#planned_framework",
      constraints: { framework: Regexp.union(Framework.planned.map(&:id)) }

  # Registry endpoints — consumed by the wabi CLI in user apps
  get "/r/:name",                     to: "registry#show", as: :registry_component, constraints: { name: /[a-z][a-z0-9_]*/ }
  get "/r/:name.json",                to: "registry#show",                              constraints: { name: /[a-z][a-z0-9_]*/ }
  get "/r/themes/:slug.css",          to: "registry#theme", as: :registry_theme,
      constraints: { slug: /(_shared|[a-z][a-z0-9_]*)/ }
end
