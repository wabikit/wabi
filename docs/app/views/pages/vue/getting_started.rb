# frozen_string_literal: true

module Views
  module Pages
    module Vue
      class GettingStarted < Views::Base
        include Docs::Prose

        def view_template
          render ::Components::Site::Layout.new(title: "Getting started", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Getting started" }
              p(class: "text-muted-foreground mb-8") { "Add Wabi to a Vue 3.5 app that uses Tailwind CSS 4." }

              callout do
                strong { "Not on npm yet. " }
                rich "The package is an alpha (`0.1.0-alpha.0`). All 49 components work, but the install command below only works after the first release. Until then, run it from the repository."
              end

              section "1. Install the package"
              snippet "pnpm add @wabikit/vue", language: "shell"
              para "There is no plugin to register. You import each component where you use it."

              section "2. Import the styles"
              para "In your main CSS file, after Tailwind:"
              snippet <<~CSS, language: "css"
                @import "tailwindcss";
                @import "@wabikit/vue/styles.css";
              CSS
              para "The file brings the default theme and tells Tailwind to scan the classes of the package."

              section "3. Use a component"
              snippet <<~VUE
                <script setup lang="ts">
                import { ref } from "vue"
                import { Button, Switch } from "@wabikit/vue"

                const alerts = ref(true)
                </script>

                <template>
                  <Switch v-model="alerts">Email alerts</Switch>
                  <Button :disabled="!alerts">Save</Button>
                </template>
              VUE

              section "4. Add the toaster"
              para "Only if you use toasts. Render it once, for example in `App.vue`, and call `toast()` from anywhere."
              snippet <<~VUE
                <template>
                  <RouterView />
                  <Toaster />
                </template>
              VUE

              section "Run it from the repository"
              snippet <<~SHELL, language: "shell"
                git clone https://github.com/wabikit/wabi
                cd wabi/packages/vue
                pnpm install
                pnpm dev
              SHELL
              para "This opens a page with every component at `http://localhost:5188`."

              section "Next steps"
              ul(class: "list-disc pl-5 space-y-2") do
                li { a(href: "/docs/vue/conventions") { "Read the conventions" } }
                li { a(href: "/docs/vue/components") { "See the components" } }
                li { a(href: "/docs/vue/theming") { "Choose a theme" } }
              end
            end
          end
        end
      end
    end
  end
end
