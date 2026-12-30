# frozen_string_literal: true

module Views
  module Pages
    module Docs
      # Shortcuts for documentation text.
      module Prose
        private

        def section(title, id: title.parameterize)
          h2(id: id, class: "text-2xl font-semibold mt-10 mb-3") { title }
        end

        # `text` in backticks becomes <code>.
        def rich(text)
          text.split(/(`[^`]+`)/).each do |piece|
            piece.start_with?("`") ? code { piece.delete("`") } : plain(piece)
          end
        end

        def para(text) = p(class: "mb-3 leading-relaxed") { rich(text) }

        def bullets(items)
          ul(class: "list-disc pl-5 space-y-2") { items.each { |item| li { rich(item) } } }
        end

        def snippet(source, language: "vue")
          render ::Components::Site::CodeBlock.new(language: language, source: source)
        end

        def callout(&) = div(class: "docs-callout", role: "note", &)
      end
    end
  end
end
