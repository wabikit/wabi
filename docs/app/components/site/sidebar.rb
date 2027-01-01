# frozen_string_literal: true

module Components
  module Site
    class Sidebar < Components::Base
      GUIDES = {
        "rails" => [["Introduction", "getting-started"], ["Theming", "theming"], ["Theme gallery", "themes"], ["Philosophy", "philosophy"]],
        "vue"   => [["Introduction", "getting-started"], ["Conventions", "conventions"], ["Theming", "theming"]],
        "angular" => [["Introduction", "getting-started"], ["Conventions", "conventions"], ["Theming", "theming"]],
        "leptos" => [["Introduction", "getting-started"], ["Conventions", "conventions"], ["Theming", "theming"]],
        "dioxus" => [["Introduction", "getting-started"], ["Conventions", "conventions"], ["Theming", "theming"]],
      }.freeze

      COMPONENTS = {
        "Forms"            => %w[button checkbox color_picker combobox date_picker file_upload form input input_otp label number_input radio_group rating_group select slider switch tags_input textarea toggle toggle_group],
        "Layout & Display" => %w[alert avatar badge card carousel separator splitter table skeleton data_table sidebar],
        "Overlays"         => %w[alert_dialog command dialog drawer hover_card popover tooltip],
        "Menus"            => %w[dropdown_menu context_menu],
        "Navigation"       => %w[accordion breadcrumb collapsible navigation_menu pagination tabs tree_view],
        "Feedback"         => %w[toast progress],
      }.freeze

      NAMES = { "input_otp" => "Input OTP" }.freeze

      def self.component_name(slug) = NAMES[slug] || slug.split("_").map(&:capitalize).join(" ")

      def self.groups(framework)
        guides = GUIDES.fetch(framework.id).map { |name, page| { name: name, path: "#{framework.base}/#{page}" } }
        [{ label: "Getting Started", items: guides }] +
          COMPONENTS.map do |label, slugs|
            { label: label, items: slugs.map { |slug| { name: component_name(slug), path: framework.component_path(slug) } } }
          end
      end

      def initialize(current_path:)
        @current_path = current_path
        @framework    = ::Framework.for_path(current_path)
      end

      def view_template
        aside(
          data: { controller: "site--sidebar-scroll" },
          class: "sidebar-mobile-target hidden lg:block site-sidebar"
        ) do
          render Components::Site::FrameworkPicker.new(current_path: @current_path)

          self.class.groups(@framework).each do |group|
            render Components::Site::Sidebar::Group.new(
              label: group[:label], items: group[:items], current_path: @current_path
            )
          end
        end
      end
    end
  end
end
