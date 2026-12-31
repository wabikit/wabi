# frozen_string_literal: true

require "yaml"

module Views
  module Pages
    module Components
      class Index < Views::Base
        @descriptions = nil

        class << self
          def descriptions
            @descriptions ||= ComponentsController::ALL.to_h do |name|
              manifest_path = Rails.root.join("..", "registry", "components", name, "manifest.yml").realpath
              [name, YAML.safe_load_file(manifest_path)["description"].to_s]
            end
          end
        end

        def initialize(framework: ::Framework.find("rails"))
          @framework = framework
        end

        def view_template
          render ::Components::Site::Layout.new(title: "Components", chrome: :sidebar_only) do
            main(class: "container mx-auto py-12 px-4 max-w-5xl") do
              h1(class: "text-4xl font-bold mb-2") { "Components" }
              p(class: "text-muted-foreground mb-8") do
                "#{::ComponentsController::ALL.size} components for #{@framework.name}. " \
                "Each page has live examples, the code to copy and notes on keyboard use."
              end

              ::Components::Site::Sidebar::COMPONENTS.each do |group, slugs|
                h2(id: group.parameterize, class: "text-2xl font-semibold mt-10 mb-4") { group }
                ul(class: "component-list") do
                  slugs.sort.each do |slug|
                    li do
                      a(href: @framework.component_path(slug)) do
                        span(class: "component-list__name") { ::Components::Site::Sidebar.component_name(slug) }
                        span(class: "component-list__text") { description(slug) }
                      end
                    end
                  end
                end
              end
            end
          end
        end

        private

        def description(slug)
          (@framework.id != "rails" && FrameworkDocs.for(@framework.id).description(slug)) || self.class.descriptions.fetch(slug, "")
        end
      end
    end
  end
end
