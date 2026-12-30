# frozen_string_literal: true

class VueDocsController < ApplicationController
  layout false

  def getting_started = render(Views::Pages::Vue::GettingStarted.new)
  def conventions     = render(Views::Pages::Vue::Conventions.new)
  def theming         = render(Views::Pages::Vue::Theming.new)
  def components      = render(Views::Pages::Components::Index.new(framework: Framework.find("vue")))

  def component
    slug = params[:name]
    raise ActionController::RoutingError, "Unknown component: #{slug}" unless ComponentsController::ALL.include?(slug)

    render Views::Pages::Vue::Component.new(slug: slug)
  end
end
