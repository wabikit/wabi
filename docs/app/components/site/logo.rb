# frozen_string_literal: true

module Components
  module Site
    # The faceted gem with a chipped corner. Takes the text color.
    class Logo < Components::Base
      def initialize(size: 22) = @size = size

      def view_template
        raw safe(<<~SVG)
          <svg viewBox="0 0 32 32" width="#{@size}" height="#{@size}" class="shrink-0" aria-hidden="true">
            <path d="M9 6.5 L22.5 6 L26 10 L24.5 11.2 L28 13 L16 28 L4 13 Z" fill="currentColor"/>
            <path d="M9 6.5 L22.5 6 L21.5 13 L10.5 13 Z" fill="#fff" fill-opacity="0.13"/>
            <path d="M22.5 6 L26 10 L24.5 11.2 L28 13 L21.5 13 Z" fill="#fff" fill-opacity="0.20"/>
            <path d="M21.5 13 L28 13 L16 28 Z" fill="#fff" fill-opacity="0.10"/>
            <path d="M9 6.5 L10.5 13 L4 13 Z" fill="#000" fill-opacity="0.18"/>
            <path d="M4 13 L10.5 13 L16 28 Z" fill="#000" fill-opacity="0.12"/>
          </svg>
        SVG
      end
    end
  end
end
