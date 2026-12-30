# frozen_string_literal: true

require "yaml"

# Reads the Vue documentation from packages/vue/examples: the example files,
# their text (docs.yml) and the generated prop tables (api.json).
module VueDocs
  ROOT = Rails.root.join("../packages/vue/examples")
  BUNDLE = Rails.public_path.join("vue-examples/mount.js")

  Example = Data.define(:id, :title, :source)

  module_function

  def text(slug)     = load_file("docs.yml") { |path| YAML.safe_load_file(path) }.fetch(slug)
  def api(slug)      = load_file("api.json") { |path| JSON.parse(path.read) }.fetch(slug)
  def description(slug) = text(slug)["description"]
  def notes(slug)    = text(slug).fetch("notes", [])
  def keyboard(slug) = text(slug).fetch("keyboard", [])

  def examples(slug)
    text(slug).fetch("examples", { "basic" => "Example" }).map do |file, title|
      Example.new(id: "#{slug}/#{file}", title: title, source: ROOT.join(slug, "#{file}.vue").read)
    end
  end

  # The bundle keeps its file name, so the URL changes with its content.
  def bundle_url
    "/vue-examples/mount.js?v=#{BUNDLE.exist? ? Digest::MD5.file(BUNDLE).hexdigest.first(8) : 'missing'}"
  end

  def load_file(name)
    return yield(ROOT.join(name)) unless Rails.application.config.enable_reloading == false

    (@files ||= {})[name] ||= yield(ROOT.join(name))
  end
end
