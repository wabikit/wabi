# frozen_string_literal: true

require "rails_helper"

RSpec.describe "Frameworks", type: :request do
  { "vue" => "Props and events", "angular" => "Inputs and outputs", "leptos" => "Props" }.each do |id, table_heading|
    framework = Framework.find(id)
    docs = FrameworkDocs.for(id)

    describe "#{framework.name} docs" do
      it "redirects #{framework.base} to the first page" do
        get framework.base
        expect(response).to redirect_to(framework.start_path)
      end

      %w[getting-started conventions theming components].each do |page|
        it "GET #{framework.base}/#{page} marks #{framework.name} as the current framework" do
          get "#{framework.base}/#{page}"
          expect(response).to have_http_status(:ok)
          expect(response.body).to include(%(data-pagefind-filter="framework:#{framework.name}"))
        end
      end

      ComponentsController::ALL.each do |slug|
        it "documents #{slug} with live examples, a table and keyboard notes" do
          get framework.component_path(slug)
          expect(response).to have_http_status(:ok)
          docs.examples(slug).each do |example|
            expect(response.body).to include(%(id-value="#{example.id}"))
            [*docs.files(example.id), *docs.assets].each do |file|
              expect(response.body).to include(%(href="#{file}"))
              expect(Rails.public_path.join(file.delete_prefix("/").split("?").first)).to exist
            end
          end
          expect(response.body).to include("Keyboard and screen readers", table_heading)
          expect(response.body).to include(%(href="/docs/components/#{slug}"))
        end
      end

      it "answers 404 for an unknown component" do
        get framework.component_path("nope")
        expect(response).to have_http_status(:not_found)
      end

      it "has a file for every example and an example for every file" do
        expect(ComponentsController::ALL.flat_map { |slug| docs.examples(slug).map(&:id) }).to match_array(docs.example_ids)
      end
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
    expect(Framework.find("angular").counterpart("/docs/vue/components/dialog")).to eq("/docs/angular/components/dialog")
    expect(Framework.find("rails").counterpart("/docs/vue/components/dialog")).to eq("/docs/components/dialog")
    expect(Framework.find("rails").counterpart("/docs/vue/conventions")).to eq("/docs/getting-started")
    expect(Framework.find("leptos").counterpart("/docs/angular/components/dialog")).to eq("/docs/leptos/components/dialog")
    expect(Framework.find("dioxus").counterpart("/docs/components/dialog")).to eq("/docs/dioxus")
  end
end
