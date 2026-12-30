# frozen_string_literal: true

module Components
  module Site
    # A running Vue example with its source. The browser loads the same file the
    # Code tab shows, bundled by `pnpm examples` in packages/vue.
    class VueExample < Components::Base
      def initialize(example:) = @example = example

      def view_template
        render ComponentPreview.new(source: @example.source, language: "vue") do
          div(class: "vue-example", data: {
            controller: "site--vue-example",
            "site--vue-example-id-value": @example.id,
            "site--vue-example-src-value": ::VueDocs.bundle_url,
          }) do
            noscript { "This example needs JavaScript." }
          end
        end
      end
    end
  end
end
