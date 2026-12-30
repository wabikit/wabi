# frozen_string_literal: true

require "rails_helper"

RSpec.describe "Frameworks", type: :request do
  describe "Vue docs" do
    it "redirects /docs/vue to the first page" do
      get "/docs/vue"
      expect(response).to redirect_to("/docs/vue/getting-started")
    end

    %w[getting-started conventions theming components].each do |page|
      it "GET /docs/vue/#{page} marks Vue as the current framework" do
        get "/docs/vue/#{page}"
        expect(response).to have_http_status(:ok)
        expect(response.body).to include('data-pagefind-filter="framework:Vue"')
      end
    end

    ComponentsController::ALL.each do |slug|
      it "documents #{slug} with live examples, props and keyboard notes" do
        get "/docs/vue/components/#{slug}"
        expect(response).to have_http_status(:ok)
        VueDocs.examples(slug).each do |example|
          expect(response.body).to include(%(id-value="#{example.id}"))
          VueDocs.files(example.id).each do |file|
            expect(response.body).to include(%(href="#{file}"))
            expect(Rails.public_path.join(file.delete_prefix("/").split("?").first)).to exist
          end
        end
        expect(response.body).to include("Keyboard and screen readers", "Props and events")
        expect(response.body).to include(%(href="/docs/components/#{slug}"))
      end
    end

    it "answers 404 for an unknown component" do
      get "/docs/vue/components/nope"
      expect(response).to have_http_status(:not_found)
    end

    it "has a file for every example and an example for every file" do
      files = Dir.glob("*/*.vue", base: VueDocs::ROOT).map { |file| file.delete_suffix(".vue") }
      ids = ComponentsController::ALL.flat_map { |slug| VueDocs.examples(slug).map(&:id) }
      expect(ids).to match_array(files)
    end
  end

  Framework.planned.each do |framework|
    it "says that #{framework.name} has no release yet" do
      get "/docs/#{framework.id}"
      expect(response).to have_http_status(:ok)
      expect(response.body).to include("nothing to install yet")
    end
  end

  it "keeps you on the same component when you switch" do
    expect(Framework.find("vue").counterpart("/docs/components/dialog")).to eq("/docs/vue/components/dialog")
    expect(Framework.find("rails").counterpart("/docs/vue/components/dialog")).to eq("/docs/components/dialog")
    expect(Framework.find("rails").counterpart("/docs/vue/conventions")).to eq("/docs/getting-started")
    expect(Framework.find("leptos").counterpart("/docs/components/dialog")).to eq("/docs/leptos")
  end
end
