# frozen_string_literal: true

module Views
  module Pages
    module Leptos
      class Conventions < Views::Base
        include Docs::Prose

        DIFFERENCES = [
          ["Parts", "`DialogTrigger.new`", "`<DialogTrigger>`"],
          ["Options", "`appearance: :outline`", "`appearance=ButtonAppearance::Outline`"],
          ["Accordion, ToggleGroup", "`type: :multiple`", "`multiple=true`"],
          ["Combobox", "`url:` for remote options", "`filter=false` and `on_search`"],
          ["Overlays", "Stimulus actions open and close them", "`open=signal`"],
          ["Toast", "`turbo_stream.wabi_toast`", "`show_toast()`"],
          ["Your copy of the code", "Copied into your app", "Stays in the crate"],
        ].freeze

        def view_template
          render ::Components::Site::Layout.new(title: "Conventions", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Conventions" }
              p(class: "text-muted-foreground mb-8") { "Every component follows the same few rules." }

              section "Parts"
              para "A component is a set of parts with the same names as in Rails. You choose their order and what goes inside."
              markup <<~RUST
                <Card>
                    <CardHeader>
                        <CardTitle>"Team plan"</CardTitle>
                    </CardHeader>
                    <CardContent>"Five people can edit."</CardContent>
                </Card>
              RUST
              para "The triggers of overlays have no style of their own. Give them an `appearance` or a `size` and they look like a Wabi button:"
              markup '<DialogTrigger appearance=ButtonAppearance::Outline>"Edit"</DialogTrigger>'

              section "State"
              para "`value`, `checked`, `open` and the like are two-way. Pass an `RwSignal` or a pair of `ReadSignal` and `WriteSignal`, and the component reads and writes it."
              para "Pass a plain value to only set where it starts. The component then keeps its own state."
              markup <<~RUST
                <Tabs value=tab>…</Tabs>
                <Tabs value="account">…</Tabs>
              RUST
              para "To close something from your code, set its signal:"
              markup <<~RUST
                <Dialog open>
                    …
                    <DialogAction on:click=move |_| open.set(false)>"Save"</DialogAction>
                </Dialog>
              RUST
              para "`Slider`, `Calendar` and `DatePicker` take one value or a `Vec` of them. Dates are strings such as `2026-06-15`."

              section "Classes, attributes and listeners"
              para "Your classes win over the built-in ones, even when they set the same property."
              markup '<Button class="rounded-full" on:click=save>"Save"</Button>'
              para "Any other attribute goes on with `attr:`. On the content of an overlay, it lands on the content itself."
              markup '<Input value=email attr:id="email" attr:r#type="email" />'
              para "Your listeners run first. Calling `prevent_default()` skips what the component would do."

              section "Forms"
              para "Give a control a `name` and it is submitted with its form. Lists and ranges use the names Rails expects: `tags[]`, `price[min]`, `stay[start]`."
              para "`Input` and `Textarea` are native fields, so their name is an attribute: `attr:name`."

              section "Server rendering"
              para "The components render on the server and hydrate. Anything that floats moves under `body` once the page runs. Set `portal=false` on the root to keep it in place."
              para "`show_toast` only works in the browser: call it from a listener or an effect."

              section "Differences from Rails"
              div(class: "docs-table", tabindex: "0", role: "region", "aria-label": "Differences from Rails") do
                table do
                  thead { tr { ["Topic", "Rails", "Leptos"].each { |head| th(scope: "col") { head } } } }
                  tbody do
                    DIFFERENCES.each { |row| tr { row.each { |cell| td { rich(cell) } } } }
                  end
                end
              end
            end
          end
        end

        private

        def markup(source) = snippet(source, language: "leptos-view")
      end
    end
  end
end
