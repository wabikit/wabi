# frozen_string_literal: true

# The frameworks Wabi is documented for. Rails keeps its original URLs
# (/docs/...); every other framework lives under /docs/<id>/...
Framework = Data.define(:id, :name, :status, :icon, :note) do
  def available? = status != :planned

  def base = id == "rails" ? "/docs" : "/docs/#{id}"

  def start_path = available? ? "#{base}/getting-started" : base

  def components_path = "#{base}/components"

  def component_path(slug) = "#{components_path}/#{slug}"

  def status_label = { stable: "Stable", alpha: "Alpha", planned: "Planned" }.fetch(status)
end

class Framework
  ALL = [
    new(id: "rails",   name: "Rails",   status: :stable,  icon: "ruby",    note: "Phlex and Stimulus"),
    new(id: "vue",     name: "Vue",     status: :alpha,   icon: "vue",     note: "Vue 3.5"),
    new(id: "leptos",  name: "Leptos",  status: :planned, icon: "leptos",  note: "Rust, next in line"),
    new(id: "dioxus",  name: "Dioxus",  status: :planned, icon: "rust",    note: "Rust, after Leptos"),
    new(id: "angular", name: "Angular", status: :planned, icon: "angular", note: "If people ask for it"),
  ].freeze

  # Pages that exist in every available framework. The picker keeps you on the
  # same page when you switch; anything else goes to the framework's first page.
  SHARED_PAGES = %r{\A(?:getting-started|theming|components(?:/[a-z][a-z0-9_]*)?)\z}

  class << self
    def find(id) = ALL.find { |f| f.id == id } || raise(KeyError, "Unknown framework: #{id}")

    def available = ALL.select(&:available?)

    def planned = ALL.reject(&:available?)

    def for_path(path)
      ALL.find { |f| f.id != "rails" && (path == f.base || path.start_with?("#{f.base}/")) } || find("rails")
    end
  end

  # Where this framework documents what `path` documents.
  def counterpart(path)
    return start_path unless available?

    page = path.delete_prefix("#{self.class.for_path(path).base}/")
    page.match?(SHARED_PAGES) ? "#{base}/#{page}" : start_path
  end
end
