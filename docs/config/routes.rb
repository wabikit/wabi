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

  Framework.packages.map(&:id).each do |framework|
    scope "/docs/#{framework}", controller: "framework_docs", defaults: { framework: framework } do
      get "/",                 to: redirect("/docs/#{framework}/getting-started")
      get "/getting-started",  action: :getting_started
      get "/conventions",      action: :conventions
      get "/theming",          action: :theming
      get "/components",       action: :components
      get "/components/:name", action: :component, constraints: { name: /[a-z][a-z0-9_]*/ }
    end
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
