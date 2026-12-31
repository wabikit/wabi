# frozen_string_literal: true

require "rouge"

module Rouge
  module Lexers
    # HTML plus [input], (output) and [(both)] attributes, #references, {{ }} and @blocks.
    class AngularTemplate < HTML
      title "Angular template"
      desc "HTML with Angular's template syntax"
      tag "angular-html"

      prepend :root do
        rule(/\{\{.*?\}\}/m, Str::Interpol)
        rule(/@(?:if|else|for|switch|case|default|let)\b[^{\n]*\{?/, Keyword)
        rule(/\}/, Keyword)
      end

      prepend :tag do
        # Brackets are their own tokens, so the name inside reads on its own.
        rule(/(\[\(|[\[(*#])([\w.-]+)(\)\]|[\])])?(\s*=\s*)/m) do
          groups Punctuation, Name::Attribute, Punctuation, Operator
          push :attr
        end
        rule(/#[\w-]+/, Name::Attribute)
      end
    end

    # TypeScript whose `template:` strings are colored as markup.
    class Angular < Lexer
      title "Angular"
      desc "Angular components with inline templates"
      tag "angular"

      TEMPLATE = /(?<=template: `\n)(.*?)(^ *`)/m

      # The pieces repeat as: code, template, closing backtick.
      def stream_tokens(source, &block)
        source.split(TEMPLATE).each_with_index do |piece, index|
          case index % 3
          when 0 then Typescript.new(options).lex(piece, &block)
          when 1 then AngularTemplate.new(options).lex(piece, &block)
          when 2 then yield Token::Tokens::Str::Double, piece
          end
        end
      end
    end
  end
end
