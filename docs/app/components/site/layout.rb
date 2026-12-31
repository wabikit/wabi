# frozen_string_literal: true

# Note: Phlex 2.x's `phlex:install` generator creates a `Components::Base`
# instead of the top-level `ApplicationComponent` used by Phlex 1.x. The
# autoloader (see config/initializers/phlex.rb) namespaces everything under
# `app/components/` into the `Components::` module, so this class autoloads
# as `Components::Site::Layout`.
module Components
  module Site
    class Layout < Components::Base
      include Phlex::Rails::Helpers::Request

      CHROME_VALUES = [:bare, :sidebar_only, :full].freeze
      DESCRIPTION = "Documentation for Wabi, a library of 49 accessible UI components for Rails, Vue, Angular and Leptos."

      def initialize(title:, chrome: :bare, description: DESCRIPTION)
        raise ArgumentError, "chrome must be one of #{CHROME_VALUES}" unless CHROME_VALUES.include?(chrome)
        @title = title
        @chrome = chrome
        @description = description
      end

      def view_template(&block)
        doctype
        html(lang: "en", data: { controller: "wabi--theme" }) do
          head { render Components::Site::Head.new(title: page_title, description: @description) }
          body(class: "antialiased") do
            # .site carries the brand's own colors. The palette the reader picks
            # stays on <html> and only paints what sits in .preview-surface.
            div(class: "site min-h-screen bg-background text-foreground") do
              render_header
              render_chrome(&block)
            end
            render ::Components::UI::Toaster.new
          end
        end
      end

      private

      def framework = ::Framework.for_path(request.path)

      # "Button in Vue": every framework documents the same component.
      def page_title
        @chrome == :bare ? "#{@title} — Wabi" : "#{@title} in #{framework.name} — Wabi"
      end

      def render_header
        header(class: "site-header") do
          div(class: "site-header__bar") do
            div(class: "flex items-center gap-2") do
              render ::Components::Site::SidebarToggle.new if @chrome != :bare
              a(href: "/", class: "site-logo", data: { turbo: "false" }) do
                render ::Components::Site::Logo.new
                span { "Wabi" }
              end
            end
            nav(class: "site-nav", "aria-label": "Main") do
              a(href: framework.start_path) { "Docs" }
              a(href: ::Framework.find(framework.available? ? framework.id : "rails").components_path) { "Components" }
              a(href: "/docs/themes") { "Themes" }
            end
            div(class: "flex items-center gap-2 ml-auto") do
              render ::Components::Site::SearchBox.new(framework: framework) if @chrome != :bare
              render ::Components::Site::ThemePicker.new
              render ::Components::Site::ModeToggle.new
              render ::Components::Site::GithubStar.new
            end
          end
        end
      end

      def render_chrome(&block)
        return raw(safe(capture(&block))) if @chrome == :bare

        div(class: "site-columns") do
          render ::Components::Site::Sidebar.new(current_path: request.path)
          div(class: "site-content", data: { pagefind_filter: "framework:#{framework.name}" }) do
            if ::Components::Site::FrameworkTabs.for?(request.path)
              render ::Components::Site::FrameworkTabs.new(current_path: request.path)
            end
            raw safe(capture(&block))
          end
          render ::Components::Site::TableOfContents.new if @chrome == :full
        end
      end
    end
  end
end
