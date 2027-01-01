# frozen_string_literal: true

# The docs of the frameworks that ship as a package: /docs/vue, /docs/angular...
class FrameworkDocsController < ApplicationController
  layout false

  PAGES = {
    "vue"     => { getting_started: Views::Pages::Vue::GettingStarted, conventions: Views::Pages::Vue::Conventions },
    "angular" => { getting_started: Views::Pages::Angular::GettingStarted, conventions: Views::Pages::Angular::Conventions },
    "leptos"  => { getting_started: Views::Pages::Leptos::GettingStarted, conventions: Views::Pages::Leptos::Conventions },
    "dioxus"  => { getting_started: Views::Pages::Dioxus::GettingStarted, conventions: Views::Pages::Dioxus::Conventions },
  }.freeze

  def getting_started = render(PAGES.dig(framework.id, :getting_started).new)
  def conventions     = render(PAGES.dig(framework.id, :conventions).new)
  def theming         = render(Views::Pages::Package::Theming.new(framework: framework))
  def components      = render(Views::Pages::Components::Index.new(framework: framework))

  def component
    slug = params[:name]
    raise ActionController::RoutingError, "Unknown component: #{slug}" unless ComponentsController::ALL.include?(slug)

    render Views::Pages::Package::Component.new(framework: framework, slug: slug)
  end

  private

  def framework = Framework.find(params[:framework])
end
