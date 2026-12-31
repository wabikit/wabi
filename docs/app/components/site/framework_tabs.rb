# frozen_string_literal: true

module Components
  module Site
    # Rails | Vue | Angular | Leptos links above a page that every framework documents.
    class FrameworkTabs < Components::Base
      def self.for?(path)
        framework = ::Framework.for_path(path)
        framework.available? && path.delete_prefix("#{framework.base}/").match?(::Framework::SHARED_PAGES)
      end

      def initialize(current_path:)
        @path = current_path
      end

      def view_template
        nav(class: "fw-tabs", "aria-label": "Framework") do
          ::Framework.available.each do |fw|
            a(href: fw.counterpart(@path), data: { framework: fw.id },
              "aria-current": (fw == ::Framework.for_path(@path) ? "page" : nil)) do
              img(src: "/kit/icons/#{fw.icon}.svg", alt: "", width: 16, height: 16)
              plain fw.name
            end
          end
        end
      end
    end
  end
end
