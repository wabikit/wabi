require "rails_helper"
require "wabi/docs/indexer"
require "tmpdir"
require "fileutils"

RSpec.describe Wabi::Docs::Indexer do
  describe "::ROUTES_TO_INDEX" do
    it "covers the guides and every component page of every framework" do
      expect(described_class::ROUTES_TO_INDEX.size).to eq(6 + 3 * 4 + 4 * ComponentsController::ALL.size)
    end

    it "includes every component detail page from ComponentsController::ALL" do
      ComponentsController::ALL.each do |name|
        expect(described_class::ROUTES_TO_INDEX).to include("/docs/components/#{name}")
      end
    end

    it "excludes /preview" do
      expect(described_class::ROUTES_TO_INDEX).not_to include("/preview")
    end
  end

  describe ".crawl" do
    # One crawl for every example: it renders more than a hundred pages.
    before(:context) do
      @dir = Dir.mktmpdir
      described_class.crawl(output_dir: @dir)
    end

    after(:context) { FileUtils.remove_entry(@dir) }

    it "writes one .html file per route, all 200, mirroring the URL structure" do
      files = Dir.glob(File.join(@dir, "**/*.html"))
      expect(files.size).to eq(described_class::ROUTES_TO_INDEX.size)
      files.each { |f| expect(File.read(f)).to include("<!doctype html>") }
    end

    it "writes /docs/components/button to docs/components/button.html (nested), not flattened" do
      expect(File.exist?(File.join(@dir, "docs/components/button.html"))).to be true
      expect(File.exist?(File.join(@dir, "docs_components_button.html"))).to be false
    end

    it "keeps the Vue page of a component apart from the Rails one" do
      expect(File.read(File.join(@dir, "docs/vue/components/button.html"))).to include('data-pagefind-filter="framework:Vue"')
      expect(File.read(File.join(@dir, "docs/components/button.html"))).to include('data-pagefind-filter="framework:Rails"')
    end

    it "writes / to index.html at root" do
      expect(File.exist?(File.join(@dir, "index.html"))).to be true
    end
  end
end
