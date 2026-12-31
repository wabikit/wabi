# frozen_string_literal: true

module Views
  module Pages
    module Angular
      class GettingStarted < Views::Base
        include Docs::Prose

        def view_template
          render ::Components::Site::Layout.new(title: "Getting started", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Getting started" }
              p(class: "text-muted-foreground mb-8") { "Add Wabi to an Angular 22 app that uses Tailwind CSS 4." }

              callout do
                strong { "This is an alpha. " }
                rich "All 49 components work, but names and inputs may still change before 1.0."
              end

              section "1. Install the package"
              snippet "pnpm add @wabikit/angular", language: "shell"
              para "There is nothing to register. You import each part in the component that uses it."

              section "2. Import the styles"
              para "In your main CSS file, after Tailwind:"
              snippet <<~CSS, language: "css"
                @import "tailwindcss";
                @import "@wabikit/angular/styles.css";
              CSS
              para "The file brings the default theme and tells Tailwind to scan the classes of the package."

              section "3. Use a component"
              snippet <<~TS, language: "angular"
                import { Component, signal } from "@angular/core"
                import { WabiButton, WabiSwitch } from "@wabikit/angular"

                @Component({
                  selector: "app-alerts",
                  imports: [WabiButton, WabiSwitch],
                  template: `
                    <label wabiSwitch [(checked)]="alerts">Email alerts</label>
                    <button wabiButton [disabled]="!alerts()">Save</button>
                  `,
                })
                export class Alerts {
                  readonly alerts = signal(true)
                }
              TS

              section "4. Add the toaster"
              para "Only if you use toasts. Add it once, for example in the root component:"
              snippet '<div wabiToaster></div>', language: "angular-html"
              para "Then inject `WabiToast` anywhere and call `show()`:"
              snippet <<~TS, language: "angular"
                private readonly toast = inject(WabiToast)

                save() {
                  this.toast.show({ title: "Changes saved" })
                }
              TS

              section "Run it from the repository"
              snippet <<~SHELL, language: "shell"
                git clone https://github.com/wabikit/wabi
                cd wabi/packages/angular
                pnpm install
                pnpm dev
              SHELL
              para "This opens a page with every component at `http://localhost:5189`."

              section "Next steps"
              ul(class: "list-disc pl-5 space-y-2") do
                li { a(href: "/docs/angular/conventions") { "Read the conventions" } }
                li { a(href: "/docs/angular/components") { "See the components" } }
                li { a(href: "/docs/angular/theming") { "Choose a theme" } }
              end
            end
          end
        end
      end
    end
  end
end
