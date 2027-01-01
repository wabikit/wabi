# frozen_string_literal: true

module Components
  module Site
    module Home
      # The card on the home page. The code beside it is read from this file and
      # from the examples of each package, so it is always the code that runs.
      class InviteCard < Components::Base
        include Components::UI

        def self.rails_source
          File.read(__FILE__)[/# code\n(.*?)^\s*# end code/m, 1].gsub("::Components", "Components").then { |code| code.gsub(/^ {10}/, "") }
        end

        def self.vue_source = FrameworkDocs.for("vue").source("card/invite")[%r{<template>\n(.*?)</template>}m, 1].gsub(/^  /, "")

        def self.angular_source = FrameworkDocs.for("angular").source("card/invite")[/template: `\n(.*?)^  `/m, 1].gsub(/^    /, "")

        def self.leptos_source = FrameworkDocs.for("leptos").source("card/invite")[/view! \{\n(.*?)^    \}/m, 1].gsub(/^        /, "")

        def self.dioxus_source = FrameworkDocs.for("dioxus").source("card/invite")[/rsx! \{\n(.*?)^    \}/m, 1].gsub(/^        /, "")

        def view_template
          # code
          render Card.new do
            render CardHeader.new do
              render CardTitle.new(level: 2) { "Invite a teammate" }
              render CardDescription.new { "They get a link by email." }
            end
            render CardContent.new(class: "grid gap-3") do
              render Label.new(for_: "email") { "Email" }
              render Input.new(id: "email", type: "email")
              render Checkbox.new(name: "edit", checked: true, label: "Can edit")
            end
            render CardFooter.new do
              render Button.new { "Send invite" }
            end
          end
          # end code
        end
      end
    end
  end
end
