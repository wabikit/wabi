# frozen_string_literal: true

module Views
  module Pages
    module Package
      class Component < Views::Base
        include Docs::Prose
        include Phlex::Rails::Helpers::AssetPath

        # How each framework names what a part takes.
        WORDS = {
          "vue"     => { section: "Props and events", prop: "Prop", events: "Events",
                         intro: "Every part also takes `as`, your own classes and any attribute of its element.",
                         plain: "Without props of their own" },
          "angular" => { section: "Inputs and outputs", prop: "Input", events: "Outputs",
                         intro: "Each part is an attribute on your own element, which keeps its classes, attributes and listeners. Names in `[( )]` are two-way.",
                         plain: "Without inputs of their own" },
          "leptos"  => { section: "Props", prop: "Prop", events: "Events",
                         intro: "A `Model` is two-way: pass an `RwSignal`, or a plain value to only set the start. A `Signal` or a `MaybeProp` takes a value or any signal, and `OneOrMany` one value or a `Vec`. The rest do not change once the part is on the page. Every part also takes `class`.",
                         plain: "Without props of their own" },
          "dioxus"  => { section: "Props", prop: "Prop", events: "Events",
                         intro: "A `Model` is two-way: pass a `Signal`, or a plain value to only set the start. `OneOrMany` takes one value or a `Vec`, and a `ReadSignal` a value or any signal. Every part also takes `class` and the attributes of its element.",
                         plain: "Without props of their own" },
        }.freeze

        def initialize(framework:, slug:)
          @framework = framework
          @docs = FrameworkDocs.for(framework.id)
          @words = WORDS.fetch(framework.id)
          @slug = slug
          @name = ::Components::Site::Sidebar.component_name(slug)
          @api  = @docs.api(slug)
        end

        def view_template
          render ::Components::Site::Layout.new(title: @name, chrome: :full, description: "#{@name} for #{@framework.name}. #{description}") do
            preload_examples
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-2") { @name }
              p(class: "text-muted-foreground mb-8") { description }

              @docs.examples(@slug).each do |example|
                section example.title
                render ::Components::Site::LiveExample.new(example: example)
              end

              section "Import"
              snippet import_line, language: (@framework.crate? ? "rust" : "javascript")

              if @docs.notes(@slug).any?
                section "Good to know"
                bullets @docs.notes(@slug)
              end

              section "Keyboard and screen readers"
              bullets @docs.keyboard(@slug)

              section @words[:section]
              para @words[:intro]
              documented, plain_parts = @api.partition { |_, part| part["props"].any? || part["events"].any? }
              documented.each { |part, details| part_table(part, details) }
              if plain_parts.any?
                para "#{@words[:plain]}: #{plain_parts.map { |part, details| "`#{label(part, details)}`" }.join(', ')}."
              end
            end
          end
        end

        private

        # Starts every download with the page, instead of import by import.
        def preload_examples
          files = @docs.examples(@slug).flat_map { |example| @docs.files(example.id) }.uniq
          [asset_path("controllers/site/live_example_controller.js"), *files].each { |file| link(rel: "modulepreload", href: file) }
          @docs.assets.each { |file| link(rel: "preload", href: file, as: "fetch", type: "application/wasm", crossorigin: "anonymous") }
        end

        def description = @docs.description(@slug) || Components::Index.descriptions.fetch(@slug)

        def import_line
          return "use wabikit_#{@framework.id}::*;" if @framework.crate?

          names = @api.keys
          names += [@framework.id == "vue" ? "toast" : "WabiToast"] if @slug == "toast"
          line = "import { #{names.join(', ')} } from \"@wabikit/#{@framework.id}\""
          line.length > 80 ? "import {\n#{names.map { |name| "  #{name},\n" }.join}} from \"@wabikit/#{@framework.id}\"" : line
        end

        def part_table(part, details)
          h3(id: "api-#{part.underscore.dasherize}", class: "text-lg font-semibold mt-8 mb-2") { label(part, details) }
          if details["props"].any?
            div(class: "docs-table", tabindex: "0", role: "region", "aria-label": "#{label(part, details)}: #{@words[:prop].downcase}s") do
              table do
                thead { tr { [@words[:prop], "Type", "Default"].each { |head| th(scope: "col") { head } } } }
                tbody do
                  details["props"].each do |prop|
                    tr do
                      td { code { prop["model"] ? "[(#{prop['name']})]" : prop["name"] } }
                      td do
                        code { prop["type"] }
                        p { prop["values"].to_sentence(last_word_connector: " or ", two_words_connector: " or ") } if prop["values"]
                        p { rich(prop["text"]) } if prop["text"]
                      end
                      td { prop["required"] ? plain("Required") : default(prop["default"]) }
                    end
                  end
                end
              end
            end
          end
          para "#{@words[:events]}: #{details['events'].map { |event| "`#{event}`" }.join(', ')}." if details["events"].any?
        end

        # Angular parts go by their selector: wabiDialogTrigger, label[wabiSwitch].
        def label(part, details) = details["selector"] || part

        def default(value) = value ? code { value } : plain("None")
      end
    end
  end
end
