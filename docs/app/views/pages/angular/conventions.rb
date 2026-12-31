# frozen_string_literal: true

module Views
  module Pages
    module Angular
      class Conventions < Views::Base
        include Docs::Prose

        DIFFERENCES = [
          ["Parts", "`DialogTrigger.new`", "`wabiDialogTrigger` on a `button`"],
          ["Accordion, ToggleGroup", "`type: :multiple`", "`multiple`"],
          ["Combobox", "`url:` for remote options", "`[filter]=\"false\"` and `(search)`"],
          ["Overlays", "Stimulus actions open and close them", "`[(open)]`"],
          ["Toast", "`turbo_stream.wabi_toast`", "`WabiToast.show()`"],
          ["Your copy of the code", "Copied into your app", "Stays in the package"],
        ].freeze

        def view_template
          render ::Components::Site::Layout.new(title: "Conventions", chrome: :full) do
            main(class: "container mx-auto py-12 px-4 max-w-3xl") do
              h1(class: "text-4xl font-bold mb-4") { "Conventions" }
              p(class: "text-muted-foreground mb-8") { "Every component follows the same few rules." }

              section "Parts"
              para "A component is a set of parts with the same names as in Rails, with `wabi` in front. Each part is an attribute on an element you write, so you choose the element and the order."
              markup <<~HTML
                <div wabiCard>
                  <div wabiCardHeader><h2 wabiCardTitle>Team plan</h2></div>
                  <div wabiCardContent>Five people can edit.</div>
                </div>
              HTML
              para "One element can be several parts. This button opens the dialog and looks like a Wabi button:"
              markup '<button wabiDialogTrigger wabiButton appearance="outline">Edit</button>'

              section "State"
              para "Bind a signal with `[(value)]`, or with `[(open)]` for anything that opens. Some components have more: `[(checked)]`, `[(selected)]`, `[(page)]`, `[(size)]`."
              para "Without a binding, a component keeps its own state. Give it a value to set where it starts."
              markup <<~HTML
                <div wabiTabs [(value)]="tab">…</div>
                <div wabiTabs value="account">…</div>
              HTML
              para "To close something from the template, name it and call `close()`."
              markup <<~HTML
                <div wabiDialog #dialog="wabiDialog">
                  …
                  <button wabiDialogAction (click)="dialog.close()">Save</button>
                </div>
              HTML

              section "Classes and listeners"
              para "Your classes win over the built-in ones, even when they set the same property."
              markup '<button wabiButton class="rounded-full" (click)="save()">Save</button>'
              para "Your listeners run first. Calling `$event.preventDefault()` skips what the component would do."

              section "Forms"
              para "The form controls work with `[(value)]`, with `ngModel` and with reactive forms."
              markup '<div wabiSlider formControlName="volume">…</div>'
              para "In a plain HTML form, give the control a `name` and it is submitted too. Lists and ranges use the names Rails expects: `tags[]`, `price[min]`, `stay[start]`."

              section "Server rendering"
              para "The components render on the server and hydrate. Anything that floats moves under `body` once the page runs. Set `[portal]=\"false\"` to keep it in place."

              section "Differences from Rails"
              div(class: "docs-table", tabindex: "0", role: "region", "aria-label": "Differences from Rails") do
                table do
                  thead { tr { ["Topic", "Rails", "Angular"].each { |head| th(scope: "col") { head } } } }
                  tbody do
                    DIFFERENCES.each { |row| tr { row.each { |cell| td { rich(cell) } } } }
                  end
                end
              end
            end
          end
        end

        private

        def markup(source) = snippet(source, language: "angular-html")
      end
    end
  end
end
