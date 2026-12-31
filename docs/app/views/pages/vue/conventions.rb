# frozen_string_literal: true

module Views
  module Pages
    module Vue
      class Conventions < Views::Base
        include Docs::Prose

        DIFFERENCES = [
          ["Accordion, ToggleGroup", "`type: :multiple`", "`multiple`"],
          ["Combobox", "`url:` for remote options", "`:filter=\"false\"` and `@search`"],
          ["Overlays", "Stimulus actions open and close them", "`v-model:open`"],
          ["Toast", "`turbo_stream.wabi_toast`", "`toast()`"],
          ["Your copy of the code", "Copied into your app", "Stays in the package"],
        ].freeze

        def view_template
          render ::Components::Site::Layout.new(title: "Conventions", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Conventions" }
              p(class: "text-muted-foreground mb-8") { "Every component follows the same few rules." }

              section "Parts"
              para "A component is a set of parts with the same names as in Rails. You write the parts, so you decide the order and what goes between them."
              snippet <<~VUE
                <Card>
                  <CardHeader><CardTitle>Team plan</CardTitle></CardHeader>
                  <CardContent>Five people can edit.</CardContent>
                </Card>
              VUE

              section "State"
              para "Use `v-model` for values and `v-model:open` for anything that opens. Some components have more: `v-model:checked`, `v-model:selected`, `v-model:page`, `v-model:size`."
              para "Without `v-model`, a component keeps its own state. Set where it starts with `default-value` or `default-open`."
              snippet <<~VUE
                <Tabs v-model="tab">…</Tabs>
                <Tabs default-value="account">…</Tabs>
              VUE

              section "Classes and attributes"
              para "Your classes win over the built-in ones, even when they set the same property. Attributes and listeners reach the element."
              snippet '<Button class="rounded-full" data-testid="save" @click="save">Save</Button>'
              para "Calling `event.preventDefault()` in a listener skips what the component would do."

              section "Another element"
              para "`as` renders a part as a different element or component."
              snippet <<~VUE
                <Button as="a" href="/pricing">See prices</Button>
                <DialogTrigger :as="Button" appearance="outline">Edit</DialogTrigger>
              VUE

              section "Forms"
              para "Give a component a `name` and it is submitted with the form around it. Lists and ranges use the names Rails expects: `tags[]`, `price[min]`, `stay[start]`."

              section "Differences from Rails"
              div(class: "docs-table", tabindex: "0", role: "region", "aria-label": "Differences from Rails") do
                table do
                  thead { tr { ["Topic", "Rails", "Vue"].each { |head| th(scope: "col") { head } } } }
                  tbody do
                    DIFFERENCES.each { |row| tr { row.each { |cell| td { rich(cell) } } } }
                  end
                end
              end
            end
          end
        end
      end
    end
  end
end
