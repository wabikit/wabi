# frozen_string_literal: true

module Components
  module Site
    module Home
      # Real components that repaint with the palette picked above them.
      class Studio < Components::Base
        include Components::UI

        # Name => the primary color of its light version.
        THEMES = {
          "default" => "#18181b", "stone" => "#78716c", "rose" => "#e11d48", "blue" => "#2563eb",
          "green" => "#16a34a", "violet" => "#7c3aed", "yellow" => "#facc15", "orange" => "#f97316"
        }.freeze

        PEOPLE = [
          ["Ada Lovelace", "Admin", nil], ["Grace Hopper", "Editor", nil], ["Alan Turing", "Editor", :secondary],
          ["Katherine Johnson", "Viewer", nil], ["Edsger Dijkstra", "Viewer", :secondary]
        ].freeze

        def view_template
          div(class: "studio fill") do
            div(class: "studio__bar") { swatches; modes }
            div(class: "studio__mode", data: { mode: "light", "site--home-target": "mode" }) do
              div(class: "studio__room demo ui ui-wabi", data: { theme: "blue", "site--home-target": "theme" }) do
                section_calendar
                section_people
                section_form
              end
            end
          end
        end

        private

        def swatches
          div(class: "swatches", role: "group", "aria-label": "Theme") do
            THEMES.each do |name, color|
              button(type: "button", value: name, "aria-pressed": (name == "blue").to_s, "aria-label": name.capitalize,
                     data: { "site--home-target": "themeButton", action: "site--home#chooseTheme" }) do
                i(style: "background:#{color}", "aria-hidden": "true")
                span { name.capitalize }
              end
            end
          end
        end

        def modes
          div(class: "choice", role: "group", "aria-label": "Mode") do
            %w[light dark].each do |mode|
              button(type: "button", value: mode, "aria-pressed": (mode == "light").to_s,
                     data: { "site--home-target": "modeButton", action: "site--home#chooseMode" }) { mode.capitalize }
            end
          end
        end

        def section_calendar
          div(class: "studio__calendar") do
            h3 { "Delivery day" }
            render Calendar.new(default_value: "2027-03-18")
          end
        end

        def section_people
          div(class: "studio__people") do
            h3 { "Team" }
            render Table.new do
              render TableHeader.new do
                render TableRow.new do
                  %w[Name Role Status].each { |head| render(TableHead.new { head }) }
                end
              end
              render TableBody.new do
                PEOPLE.each do |name, role, status|
                  render TableRow.new do
                    render(TableCell.new(class: "font-medium") { name })
                    render(TableCell.new { role })
                    render(TableCell.new { render(Badge.new(appearance: status) { status ? "Invited" : "Active" }) })
                  end
                end
              end
            end
          end
        end

        def section_form
          div(class: "studio__form") do
            h3 { "Plan" }
            div(class: "grid gap-2") do
              render(Label.new(for_: "seats") { "Seats" })
              render NumberInput.new(id: "seats", name: "seats", value: 5, min: 1, max: 50, aria_label: "Seats")
            end
            div(class: "grid gap-2") do
              render(Label.new { "Storage used" })
              render Progress.new(value: 62, aria_label: "Storage used")
            end
            render Checkbox.new(name: "yearly", checked: true, label: "Pay once a year")
            div(class: "flex gap-3") do
              render(Button.new { "Save plan" })
              render(Button.new(appearance: :outline) { "Cancel" })
            end
          end
        end
      end
    end
  end
end
