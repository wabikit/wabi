# frozen_string_literal: true

module Components
  module Site
    # Sidebar menu to change framework. Plain links in a <details>, so it works
    # without JavaScript; each one leads to the same page in that framework.
    class FrameworkPicker < Components::Base
      def initialize(current_path:)
        @path    = current_path
        @current = ::Framework.for_path(current_path)
      end

      def view_template
        details(class: "fw-picker", data: { controller: "site--framework-picker" }) do
          summary("aria-label": "Framework: #{@current.name}") do
            option(@current)
            raw safe('<svg class="fw-picker__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')
          end
          ul do
            ::Framework::ALL.each do |fw|
              li do
                a(href: fw.counterpart(@path), "aria-current": (fw == @current ? "true" : nil),
                  data: { framework: (fw.id if fw.available?) }) { option(fw) }
              end
            end
          end
        end
      end

      private

      def option(framework)
        img(src: "/kit/icons/#{framework.icon}.svg", alt: "", width: 20, height: 20,
            class: ("fw-icon--ink" if framework.icon == "rust"))
        span(class: "fw-picker__name") { framework.name }
        span(class: "fw-status", data: { status: framework.status }) { framework.status_label }
      end
    end
  end
end
