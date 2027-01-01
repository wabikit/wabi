# frozen_string_literal: true

module Views
  module Pages
    module Dioxus
      class GettingStarted < Views::Base
        include Docs::Prose

        def view_template
          render ::Components::Site::Layout.new(title: "Getting started", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Getting started" }
              p(class: "text-muted-foreground mb-8") { "Add Wabi to a Dioxus 0.7 web app that uses Tailwind CSS 4." }

              callout do
                strong { "This is an alpha. " }
                rich "All 49 components work on the web, in the browser alone or rendered by a server. They do not work on desktop and mobile yet, and names may still change before 1.0."
              end

              section "1. Add the crate"
              snippet "cargo add wabikit-dioxus", language: "shell"
              para "It needs Rust 1.88. You do not need Node: the JavaScript that handles keys and focus comes inside the crate, and your app only gets the files of the components it uses."

              section "2. Copy the styles"
              para "Tailwind cannot read a file inside a crate, so keep a copy next to the `tailwind.css` of your project:"
              snippet "curl -O https://raw.githubusercontent.com/wabikit/wabi/main/packages/dioxus/styles/wabi.css", language: "shell"
              para "Then import it after Tailwind:"
              snippet <<~CSS, language: "css"
                @import "tailwindcss";
                @import "./wabi.css";
              CSS
              para "The file brings the default theme and the list of classes that the components use. Copy it again when you update the crate."
              para "`dx serve` finds `tailwind.css` next to `Cargo.toml` and writes `assets/tailwind.css`. Load that one in your root component, if you do not yet:"
              snippet 'document::Stylesheet { href: asset!("/assets/tailwind.css") }', language: "dioxus"

              section "3. Use a component"
              snippet <<~RUST, language: "dioxus"
                use dioxus::prelude::*;
                use wabikit_dioxus::*;

                #[component]
                fn Alerts() -> Element {
                    let alerts = use_signal(|| true);

                    rsx! {
                        Switch { checked: alerts, "Email alerts" }
                        Button { disabled: !alerts(), "Save" }
                    }
                }
              RUST

              section "4. Add the toaster"
              para "Only if you use toasts. Add it once, for example in the root component:"
              snippet "Toaster {}", language: "dioxus"
              para "Then call `show_toast` from any listener:"
              snippet 'Button { onclick: |_| _ = show_toast("Changes saved"), "Save" }', language: "dioxus"

              section "Run it from the repository"
              snippet <<~SHELL, language: "shell"
                git clone https://github.com/wabikit/wabi
                cd wabi/packages/dioxus
                pnpm install --ignore-workspace
                pnpm dev
              SHELL
              para "This opens a page with every component at `http://localhost:5193`. It needs `dx`, the Dioxus CLI, and the `wasm32-unknown-unknown` target."

              section "Next steps"
              ul(class: "list-disc pl-5 space-y-2") do
                li { a(href: "/docs/dioxus/conventions") { "Read the conventions" } }
                li { a(href: "/docs/dioxus/components") { "See the components" } }
                li { a(href: "/docs/dioxus/theming") { "Choose a theme" } }
              end
            end
          end
        end
      end
    end
  end
end
