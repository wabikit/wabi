# frozen_string_literal: true

module Components
  module Site
    # A running example with its source. The browser loads the same file the Code
    # tab shows, bundled by `pnpm examples` in the framework's package.
    class LiveExample < Components::Base
      def initialize(example:) = @example = example

      def view_template
        render ComponentPreview.new(source: @example.source, language: @example.language) do
          div(class: "live-example", data: {
            controller: "site--live-example",
            "site--live-example-id-value": @example.id,
            "site--live-example-src-value": @example.bundle_url,
          }) do
            noscript { "This example needs JavaScript." }
          end
        end
      end
    end
  end
end
