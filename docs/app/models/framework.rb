# frozen_string_literal: true

# The frameworks Wabi is documented for. Rails keeps its original URLs
# (/docs/...); every other framework lives under /docs/<id>/...
Framework = Data.define(:id, :name, :status, :icon, :note) do
  # Rust keeps a crate outside the project, so these apps copy the CSS files.
  def crate? = %w[leptos dioxus].include?(id)

  def base = id == "rails" ? "/docs" : "/docs/#{id}"

  def start_path = "#{base}/getting-started"

  def components_path = "#{base}/components"

  def component_path(slug) = "#{components_path}/#{slug}"

  def status_label = { stable: "Stable", alpha: "Alpha" }.fetch(status)
end

class Framework
  ALL = [
    new(id: "rails",   name: "Rails",   status: :stable,  icon: "ruby",    note: "Phlex and Stimulus"),
    new(id: "vue",     name: "Vue",     status: :alpha,   icon: "vue",     note: "Vue 3.5"),
    new(id: "angular", name: "Angular", status: :alpha,   icon: "angular", note: "Angular 22"),
    new(id: "leptos",  name: "Leptos",  status: :alpha,   icon: "leptos",  note: "Leptos 0.8, in Rust"),
    new(id: "dioxus",  name: "Dioxus",  status: :alpha,   icon: "rust",    note: "Dioxus 0.7, in Rust"),
  ].freeze

  # Pages that exist in every framework. The picker keeps you on the
  # same page when you switch; anything else goes to the framework's first page.
  SHARED_PAGES = %r{\A(?:getting-started|theming|components(?:/[a-z][a-z0-9_]*)?)\z}

  class << self
    def find(id) = ALL.find { |f| f.id == id } || raise(KeyError, "Unknown framework: #{id}")

    # The ones that ship as a package, documented by FrameworkDocs.
    def packages = ALL.reject { |f| f.id == "rails" }

    def for_path(path)
      ALL.find { |f| f.id != "rails" && (path == f.base || path.start_with?("#{f.base}/")) } || find("rails")
    end
  end

  # Where this framework documents what `path` documents.
  def counterpart(path)
    page = path.delete_prefix("#{self.class.for_path(path).base}/")
    page.match?(SHARED_PAGES) ? "#{base}/#{page}" : start_path
  end
end
