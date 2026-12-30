# frozen_string_literal: true

module Views
  module Pages
    module Vue
      class Component < Views::Base
        include Docs::Prose
        include Phlex::Rails::Helpers::AssetPath

        def initialize(slug:)
          @slug = slug
          @name = ::Components::Site::Sidebar.component_name(slug)
          @api  = VueDocs.api(slug)
        end

        def view_template
          render ::Components::Site::Layout.new(title: @name, chrome: :full, description: "#{@name} for Vue. #{description}") do
            preload_examples
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-2") { @name }
              p(class: "text-muted-foreground mb-8") { description }

              VueDocs.examples(@slug).each do |example|
                section example.title
                render ::Components::Site::VueExample.new(example: example)
              end

              section "Import"
              snippet import_line, language: "javascript"

              if VueDocs.notes(@slug).any?
                section "Good to know"
                bullets VueDocs.notes(@slug)
              end

              section "Keyboard and screen readers"
              bullets VueDocs.keyboard(@slug)

              section "Props and events"
              para "Every part also takes `as`, your own classes and any attribute of its element."
              documented, plain_parts = @api.partition { |_, part| part["props"].any? || part["events"].any? }
              documented.each { |part, details| part_table(part, details) }
              if plain_parts.any?
                para "Without props of their own: #{plain_parts.map { |part, _| "`#{part}`" }.join(', ')}."
              end
            end
          end
        end

        private

        # Starts every download with the page, instead of import by import.
        def preload_examples
          files = VueDocs.examples(@slug).flat_map { |example| VueDocs.files(example.id) }.uniq
          [asset_path("controllers/site/vue_example_controller.js"), *files].each { |file| link(rel: "modulepreload", href: file) }
        end

        def description = VueDocs.description(@slug) || Components::Index.descriptions.fetch(@slug)

        def import_line
          names = @api.keys
          names += ["toast"] if @slug == "toast"
          line = "import { #{names.join(', ')} } from \"@wabikit/vue\""
          line.length > 80 ? "import {\n#{names.map { |name| "  #{name},\n" }.join}} from \"@wabikit/vue\"" : line
        end

        def part_table(part, details)
          h3(id: "api-#{part.underscore.dasherize}", class: "text-lg font-semibold mt-8 mb-2") { part }
          if details["props"].any?
            div(class: "docs-table", tabindex: "0", role: "region", "aria-label": "#{part} props") do
              table do
                thead { tr { ["Prop", "Type", "Default"].each { |head| th(scope: "col") { head } } } }
                tbody do
                  details["props"].each do |prop|
                    tr do
                      td { code { prop["name"] } }
                      td { code { prop["type"] } }
                      td { prop["required"] ? plain("Required") : default(prop["default"]) }
                    end
                  end
                end
              end
            end
          end
          para "Events: #{details['events'].map { |event| "`#{event}`" }.join(', ')}." if details["events"].any?
        end

        def default(value) = value ? code { value } : plain("None")
      end
    end
  end
end
