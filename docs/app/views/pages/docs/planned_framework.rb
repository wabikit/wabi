# frozen_string_literal: true

module Views
  module Pages
    module Docs
      class PlannedFramework < Views::Base
        include Prose

        ORDER = {
          "angular" => "Angular is in progress: all 49 components work, and the package is not published yet.",
          "leptos"  => "Leptos comes after Angular.",
          "dioxus"  => "Dioxus comes after Leptos. Both use Rust, so much of the work carries over.",
        }.freeze

        def initialize(framework:) = @framework = framework

        def view_template
          render ::Components::Site::Layout.new(title: "Wabi", chrome: :sidebar_only,
                                                description: "Wabi for #{@framework.name} is planned and has no release yet.") do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Wabi for #{@framework.name}" }
              p(class: "text-muted-foreground mb-8") { "This version is planned. There is nothing to install yet, and there is no date." }

              section "What comes first"
              para ORDER.fetch(@framework.id)

              section "What will be the same"
              bullets [
                "The names of the components and their parts: `Dialog`, `DialogTrigger`, `DialogContent`.",
                "The class names, which are already shared between Rails and Vue.",
                "The eight themes and dark mode.",
              ]

              section "Ask for it"
              p(class: "mb-3 leading-relaxed") do
                plain "Requests decide the order. Open an issue on "
                a(href: "#{::Components::Site::GithubStar::REPO_URL}/issues") { "GitHub" }
                plain " and say what you are building."
              end
            end
          end
        end
      end
    end
  end
end
