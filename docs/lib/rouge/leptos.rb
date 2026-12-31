# frozen_string_literal: true

require "rouge"

module Rouge
  module Lexers
    # Rust that also knows the tags and attributes of Leptos' view! macro.
    class Leptos < Rust
      title "Leptos"
      desc "Rust with Leptos views"
      tag "leptos"

      prepend :root do
        # Rust's own angle brackets follow a name: Vec<String>, Vec::<String>.
        rule(/([A-Za-z_]\w*)(::)?(<)(?=[\w&(])/) { groups Name, Punctuation, Punctuation }
        rule %r{</?[A-Za-z][\w:]*}, Name::Tag, :leptos_tag
        # What is inside view! { } and vec![ ] reads like the rest.
        rule(/[a-z]\w*!(?=\s*[\[({])/, Name::Decorator)
      end

      state :leptos_tag do
        rule(/[-=]>/, Punctuation)
        rule %r{/?>}, Name::Tag, :pop!
        rule(/[a-z][\w:#-]*(?==[^=>])/, Name::Attribute)
        mixin :root
      end
    end

    # Only the inside of a view!, without the Rust around it.
    class LeptosView < Leptos
      title "Leptos view"
      desc "The markup of a Leptos view! macro"
      tag "leptos-view"
    end
  end
end
