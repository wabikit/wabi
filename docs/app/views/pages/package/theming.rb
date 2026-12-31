# frozen_string_literal: true

module Views
  module Pages
    module Package
      class Theming < Views::Base
        include Docs::Prose

        # Leptos apps keep the CSS files in the project: a crate cannot serve them to Tailwind.
        def initialize(framework:)
          @leptos = framework.id == "leptos"
          @styles, @themes = @leptos ? ["./wabi.css", "."] : ["@wabikit/#{framework.id}/styles.css", "@wabikit/#{framework.id}/themes"]
        end

        def view_template
          render ::Components::Site::Layout.new(title: "Theming", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Theming" }
              p(class: "text-muted-foreground mb-8") do
                plain "The same eight themes as in Rails. The "
                a(href: "/docs/themes") { "theme gallery" }
                plain " shows them side by side."
              end

              section "Change the theme"
              if @leptos
                para "Copy the theme next to `wabi.css`:"
                snippet "curl -o rose.css #{Leptos::GettingStarted::STYLES}/themes/rose.css", language: "shell"
              end
              para "Import the theme after the styles, then name it on the `html` element."
              snippet <<~CSS, language: "css"
                @import "tailwindcss";
                @import "#{@styles}";
                @import "#{@themes}/rose.css";
              CSS
              snippet '<html data-theme="rose">', language: "html"
              para "You can import several themes and change `data-theme` while the app runs."

              section "Dark mode"
              para "Every theme has a dark version. Set `data-mode` on the same element:"
              snippet 'document.documentElement.dataset.mode = "dark"', language: "javascript"
              para "Tailwind's `dark:` variant follows `data-mode` too. Wabi does not store the choice, so save it where you keep other preferences."

              section "Your own colors"
              para "Colors are CSS variables with HSL values. Override the ones you need after the imports:"
              snippet <<~CSS, language: "css"
                :root, [data-theme="default"] {
                  --primary: 220 90% 45%;
                  --primary-foreground: 0 0% 100%;
                  --radius: 0.25rem;
                }
              CSS
              para "Check the contrast of `--primary` with `--primary-foreground`: that pair colors the main button."
            end
          end
        end
      end
    end
  end
end
