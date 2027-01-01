# frozen_string_literal: true

require "yaml"

# Reads the documentation of a framework that ships as a package, from
# packages/<framework>/examples: the example files, their text (docs.yml) and
# the generated prop tables (api.json).
class FrameworkDocs
  Example = Data.define(:id, :title, :source, :language, :bundle_url)
  EXTENSIONS = { "vue" => "vue", "angular" => "ts", "leptos" => "rs", "dioxus" => "rs" }.freeze
  LANGUAGES = { "vue" => "vue", "angular" => "angular", "leptos" => "leptos", "dioxus" => "dioxus" }.freeze
  ENTRY = "examples/mount.ts"

  def self.for(id) = (@all ||= {})[id] ||= new(id)

  attr_reader :root

  def initialize(id)
    @id = id
    @extension = EXTENSIONS.fetch(id)
    @root = Rails.root.join("../packages/#{id}/examples")
    @bundle = Rails.public_path.join("#{id}-examples")
    @files = {}
  end

  def text(slug)     = load_file(@root.join("docs.yml")) { |path| YAML.safe_load_file(path) }.fetch(slug)
  def api(slug)      = load_file(@root.join("api.json")) { |path| JSON.parse(path.read) }.fetch(slug)
  def description(slug) = text(slug)["description"]
  def notes(slug)    = text(slug).fetch("notes", [])
  def keyboard(slug) = text(slug).fetch("keyboard", [])
  def source(id)     = @root.join("#{id}.#{@extension}").read

  def examples(slug)
    text(slug).fetch("examples", { "basic" => "Example" }).map do |file, title|
      id = "#{slug}/#{file}"
      Example.new(id: id, title: title, source: source(id), language: LANGUAGES.fetch(@id), bundle_url: bundle_url)
    end
  end

  # Every example on disk, as "slug/file".
  def example_ids = @root.glob("*/*.#{@extension}").map { |path| path.relative_path_from(@root).to_s.delete_suffix(".#{@extension}") }

  # The Vue bundle keeps its file name, so the URL changes with its content.
  def bundle_url
    path = @bundle.join(manifest.fetch(ENTRY).fetch("file"))
    "/#{@id}-examples/#{path.basename}?v=#{Digest::MD5.file(path).hexdigest.first(8)}"
  end

  # Every script an example needs. Without this list the browser would find them
  # one level of imports at a time.
  def files(id)
    pending = [*example_file(id), *manifest.fetch(ENTRY).fetch("imports", [])]
    seen = []
    while (key = pending.shift)
      next if seen.include?(key)

      seen << key
      pending.concat(manifest.fetch(key).fetch("imports", []))
    end
    [bundle_url, *seen.map { |key| "/#{@id}-examples/#{manifest.fetch(key).fetch('file')}" }]
  end

  # What the scripts load besides scripts: the WebAssembly of the Rust examples.
  def assets = manifest.fetch(ENTRY).fetch("assets", []).map { |file| "/#{@id}-examples/#{file}" }

  private

  # Vue and Angular load each example on its own. The Rust ones compile all of them into one file.
  def example_file(id) = ["examples/#{id}.#{@extension}"].select { |key| manifest.key?(key) }

  def manifest = load_file(@bundle.join("manifest.json")) { |path| JSON.parse(path.read) }

  def load_file(path)
    return yield(path) unless Rails.application.config.enable_reloading == false

    @files[path] ||= yield(path)
  end
end
