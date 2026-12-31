# frozen_string_literal: true

module Views
  module Pages
    module Leptos
      class GettingStarted < Views::Base
        include Docs::Prose

        STYLES = "https://raw.githubusercontent.com/wabikit/wabi/main/packages/leptos/styles"

        def view_template
          render ::Components::Site::Layout.new(title: "Getting started", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Getting started" }
              p(class: "text-muted-foreground mb-8") { "Add Wabi to a Leptos 0.8 app that uses Tailwind CSS 4." }

              callout do
                strong { "This is an alpha. " }
                rich "All 49 components work, but names and props may still change before 1.0."
              end

              section "1. Add the crate"
              snippet "cargo add wabikit-leptos --features csr", language: "shell"
              para "Turn on the same feature as in Leptos: `csr` for an app that runs only in the browser. With server rendering, add it to the lists you already have:"
              snippet <<~TOML, language: "toml"
                [features]
                hydrate = ["leptos/hydrate", "wabikit-leptos/hydrate"]
                ssr = ["leptos/ssr", "wabikit-leptos/ssr"]
              TOML
              para "It needs Rust 1.88. You do not need Node: the JavaScript that handles keys and focus comes inside the crate."

              section "2. Copy the styles"
              para "Tailwind cannot read a file inside a crate, so keep a copy next to your main CSS file:"
              snippet "curl -O #{STYLES}/wabi.css", language: "shell"
              para "Then import it after Tailwind:"
              snippet <<~CSS, language: "css"
                @import "tailwindcss";
                @import "./wabi.css";
              CSS
              para "The file brings the default theme and the list of classes that the components use. Copy it again when you update the crate."

              section "3. Use a component"
              snippet <<~RUST, language: "leptos"
                use leptos::prelude::*;
                use wabikit_leptos::*;

                #[component]
                fn Alerts() -> impl IntoView {
                    let alerts = RwSignal::new(true);

                    view! {
                        <Switch checked=alerts>"Email alerts"</Switch>
                        <Button disabled=Signal::derive(move || !alerts.get())>"Save"</Button>
                    }
                }
              RUST

              section "4. Add the toaster"
              para "Only if you use toasts. Add it once, for example in the root component:"
              snippet "<Toaster />", language: "leptos-view"
              para "Then call `show_toast` from any listener:"
              snippet '<Button on:click=|_| { show_toast("Changes saved"); }>"Save"</Button>', language: "leptos-view"

              section "5. With Trunk, choose what to preload"
              para "Each component has its own small JavaScript file, and the browser loads only the ones your app uses. Trunk would preload all of them. Say in `Trunk.toml` to preload only the app:"
              snippet <<~TOML, language: "toml"
                [build]
                pattern_preload = '<link rel="modulepreload" href="{base}{js}"><link rel="preload" href="{base}{wasm}" as="fetch" type="application/wasm" crossorigin>'
              TOML

              section "Run it from the repository"
              snippet <<~SHELL, language: "shell"
                git clone https://github.com/wabikit/wabi
                cd wabi/packages/leptos
                pnpm install --ignore-workspace
                pnpm dev
              SHELL
              para "This opens a page with every component at `http://localhost:5191`. It needs Trunk and the `wasm32-unknown-unknown` target."

              section "Next steps"
              ul(class: "list-disc pl-5 space-y-2") do
                li { a(href: "/docs/leptos/conventions") { "Read the conventions" } }
                li { a(href: "/docs/leptos/components") { "See the components" } }
                li { a(href: "/docs/leptos/theming") { "Choose a theme" } }
              end
            end
          end
        end
      end
    end
  end
end
