# frozen_string_literal: true

module Components
  module Site
    class SearchBox < Components::Base
      def initialize(framework: ::Framework.find("rails")) = @framework = framework

      def view_template
        div(id: "search", class: "w-64",
            data: { controller: "site--search", "site--search-framework-value": @framework.name })
      end
    end
  end
end
