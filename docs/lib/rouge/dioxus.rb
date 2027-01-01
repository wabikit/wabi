# frozen_string_literal: true

require "rouge"

module Rouge
  module Lexers
    # Rust that also knows the elements and attributes of Dioxus' rsx! macro.
    class Dioxus < Rust
      title "Dioxus"
      desc "Rust with Dioxus rsx"
      tag "dioxus"

      prepend :root do
        rule(/(?:[A-Z]\w*|a|b|button|div|form|h[1-6]|input|li|main|p|span|svg|ul)(?=\s*\{)/, Name::Tag)
        rule(/(?:r#)?[a-z]\w*(?=: )/, Name::Attribute)
        rule(/[a-z]\w*!(?=\s*[\[({])/, Name::Decorator)
      end
    end
  end
end
