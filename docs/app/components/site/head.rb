# frozen_string_literal: true

module Components
  module Site
    # What the docs and the home page share in <head>.
    class Head < Components::Base
      include Phlex::Rails::Helpers::StyleSheetLinkTag
      include Phlex::Rails::Helpers::JavaScriptImportmapTags

      FONTS = "https://fonts.googleapis.com/css2?family=Urbanist:wght@400..700&family=DM+Mono:wght@400;500&display=swap"

      def initialize(title:, description:)
        @title = title
        @description = description
      end

      def view_template
        meta(charset: "utf-8")
        meta(name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover")
        title { @title }
        meta(name: "description", content: @description)
        meta(property: "og:type", content: "website")
        meta(property: "og:title", content: @title)
        meta(property: "og:description", content: @description)
        meta(property: "og:image", content: "https://wabikit.dev/share.jpg")
        meta(name: "twitter:card", content: "summary_large_image")
        link(rel: "icon", href: "/favicon.ico", sizes: "32x32")
        link(rel: "icon", href: "/icon.svg", type: "image/svg+xml")
        link(rel: "icon", href: "/icon.png", type: "image/png")
        link(rel: "apple-touch-icon", href: "/icon.png")
        link(rel: "preconnect", href: "https://fonts.googleapis.com")
        link(rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true)
        link(rel: "stylesheet", href: FONTS)
        stylesheet_link_tag("tailwind", "data-turbo-track": "reload")
        javascript_importmap_tags
      end
    end
  end
end
