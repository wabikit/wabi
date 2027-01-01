# frozen_string_literal: true

module Views
  module Pages
    # type: software. deal: hero split, nav mega, close word, footer statement, rhythm surface pairs,
    # buttons pill, palette graphite-safety-orange, Urbanist + DM Mono. moment: iris-opens (#frameworks).
    class Home < Views::Base
      TITLE = "Wabi: UI components for Rails, Vue, Angular, Leptos and Dioxus"
      DESCRIPTION = "49 accessible components with the same names, parts and eight themes in Rails, Vue, Angular, Leptos and Dioxus. Free and open source."
      REPO = ::Components::Site::GithubStar::REPO_URL
      ARROW = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>'
      CHEVRON = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

      QUESTIONS = [
        ["Are the components free?", "Yes. Wabi is open source under the MIT license, for personal and commercial work."],
        ["Do I own the component code?", "In Rails, yes: a generator copies each component into your app and you edit it there. In the others, the components stay in a package and you change them with classes and themes."],
        ["Where are the packages?", "@wabikit/vue and @wabikit/angular are on npm, and wabikit-leptos and wabikit-dioxus on crates.io. All four are alphas with the 49 components, so names may still change."],
        ["Does the Dioxus version run on desktop and mobile?", "Not yet. It runs on the web, in the browser alone or rendered by a server."],
        ["Do the components work with a keyboard?", "Yes. Menus, dialogs, dates and the rest can be used without a mouse, and each page lists its keys."],
      ].freeze

      DIAGRAM = {
        layout: "bowtie",
        alt: "The class recipes, the eight themes and the Zag.js behavior feed one core, which Rails, Vue, Angular, Leptos and Dioxus use.",
        sources: [
          { label: "Class names", icon: "ui:shapes", sub: "49 components" },
          { label: "Themes", icon: "ui:palette", sub: "8 palettes" },
          { label: "Zag.js", icon: "ui:keyboard", sub: "Keys and focus" },
        ],
        core: { label: "Wabi", icon: "ui:box" },
        targets: [
          { label: "Rails", icon: "ruby", sub: "Stable" },
          { label: "Vue", icon: "vue", sub: "Alpha" },
          { label: "Angular", icon: "angular", sub: "Alpha" },
          { label: "Leptos", icon: "leptos", sub: "Alpha" },
          { label: "Dioxus", icon: "rust", sub: "Alpha" },
        ],
      }.freeze

      def view_template
        doctype
        html(lang: "en", data: { type: "software", radius: "sharp", buttons: "pill", ground: "sand", motion: true, tone: "dark" }) do
          head { render_head }
          body(class: "ground-base", data: { controller: "site--home", turbo: "false" }) do
            render_nav
            main(id: "top") do
              hero
              themes
              frameworks
              how
              faq
            end
            closing
            script(type: "module", src: "/kit/system.js")
            script(type: "module", src: "/kit/layout/layout.js")
            script(type: "module", src: "/kit/motion/motion.js")
            script(type: "module", src: "/kit/diagrams/mount.js")
          end
        end
      end

      private

      def render_head
        # First on the page: the kit sits under Wabi's own classes.
        style { raw safe("@layer theme, base, kit, components, utilities;") }
        render ::Components::Site::Head.new(title: TITLE, description: DESCRIPTION)
        meta(name: "theme-color", content: "#18191b")
        meta(name: "site-kind", content: "software")
        meta(name: "page-type", content: "software")
        link(rel: "stylesheet", href: "/kit/motion/motion.css")
        link(rel: "stylesheet", href: "/kit-home.css")
        script { raw safe("document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)") }
        %w[moments lib iris-opens/moment].each { |name| link(rel: "modulepreload", href: "/kit/moments/#{name}.js") }
      end

      # A link that follows the chosen framework.
      def docs_link(kind, **attrs, &)
        paths = ::Framework::ALL.to_h { |fw| [fw.id.to_sym, fw.public_send(kind)] }
        a(href: paths[:rails], data: { "site--home-target": "link", **paths }, **attrs, &)
      end

      def logo
        a(class: "nav__logo", href: "#top") do
          render ::Components::Site::Logo.new
          plain "Wabi"
        end
      end

      def primary(text, **attrs)
        docs_link(:start_path, class: "btn btn--primary", **attrs) { plain text; raw safe(ARROW) }
      end

      def icon(framework, **attrs)
        img(src: "/kit/icons/#{framework.icon}.svg", alt: "", width: 28, height: 28, class: ("ink-icon" if %w[rust].include?(framework.icon)), **attrs)
      end

      def render_nav
        header(class: "nav") do
          div(class: "wrap nav__bar") do
            a(class: "skip-link", href: "#top") { "Skip to content" }
            logo
            nav(class: "nav__links", "aria-label": "Main") do
              div(class: "nav__item") do
                docs_link(:components_path, class: "nav__link") { plain "Components "; raw safe(CHEVRON) }
                div(class: "nav__menu") { div(class: "wrap grid") { menu } }
              end
              div(class: "nav__item") { a(class: "nav__link", href: "#frameworks") { "Frameworks" } }
              div(class: "nav__item") { a(class: "nav__link", href: "#themes") { "Themes" } }
              div(class: "nav__item") { a(class: "nav__link", href: "#questions") { "Questions" } }
            end
            div(class: "nav__actions") do
              a(class: "nav__link", href: REPO) { "GitHub" }
              primary "Read the docs"
            end
            button(class: "nav__toggle", type: "button", "aria-expanded": "false", "aria-label": "Menu") do
              raw safe('<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>')
            end
          end
        end
      end

      MENU = {
        "Forms" => { "select" => "Pick one from a list", "date_picker" => "A day or a range", "combobox" => "Type to filter" },
        "Overlays" => { "dialog" => "Ask before going on", "dropdown_menu" => "Actions and submenus", "toast" => "Short messages" },
        "Data and layout" => { "data_table" => "Rows you can select", "tabs" => "Several views, one place", "sidebar" => "Collapses to icons" },
      }.freeze

      def menu
        MENU.each do |group, items|
          div(class: "menu-col span-3") do
            p(class: "t-label") { group }
            items.each do |slug, text|
              paths = ::Framework::ALL.to_h { |fw| [fw.id.to_sym, fw.component_path(slug)] }
              a(href: paths[:rails], data: { "site--home-target": "link", **paths }) do
                plain ::Components::Site::Sidebar.component_name(slug)
                span { text }
              end
            end
          end
        end
      end

      def hero
        section(class: "hero hero--split", data: { enter: true }, "aria-labelledby": "hero-h") do
          div(class: "wrap") do
            div(class: "hero-text grid hero__grid") do
              div(class: "hero__text span-5") do
                p(class: "hero__kicker") do
                  span(class: "dot", "aria-hidden": "true")
                  plain "Rails 1.0.1 is out. The other four are in alpha."
                end
                h1(id: "hero-h") { "UI components for Rails, Vue, Angular, Leptos and Dioxus" }
                p(class: "hero__lead") { "49 accessible components with the same names, parts and themes in all five." }
                div(class: "btn-row") do
                  primary "Read the docs"
                  docs_link(:components_path, class: "btn btn--secondary") { "See 49 components" }
                end
              end
              div(class: "hero__media live ui ui-wabi span-6 start-7") do
                div(class: "live__top", data: { mode: "light", "site--home-target": "mode" }) do
                  div(class: "demo", data: { theme: "blue", "site--home-target": "theme" }) { render ::Components::Site::Home::InviteCard.new }
                end
                div(class: "live__bar") do
                  div(class: "choice", role: "group", "aria-label": "Framework") do
                    ::Framework::ALL.each_with_index do |framework, index|
                      button(type: "button", value: framework.id, "aria-pressed": index.zero?.to_s,
                             data: { "site--home-target": "frameworkButton", action: "site--home#chooseFramework" }) do
                        icon(framework)
                        plain framework.name
                      end
                    end
                  end
                end
                source_pane("rails", ::Components::Site::Home::InviteCard.rails_source, Rouge::Lexers::Ruby.new)
                source_pane("vue", ::Components::Site::Home::InviteCard.vue_source, Rouge::Lexers::HTML.new, hidden: true)
                source_pane("angular", ::Components::Site::Home::InviteCard.angular_source, Rouge::Lexers::AngularTemplate.new, hidden: true)
                source_pane("leptos", ::Components::Site::Home::InviteCard.leptos_source, Rouge::Lexers::LeptosView.new, hidden: true)
                source_pane("dioxus", ::Components::Site::Home::InviteCard.dioxus_source, Rouge::Lexers::Dioxus.new, hidden: true)
              end
            end
          end
        end
      end

      def source_pane(framework, source, lexer, hidden: false)
        pre(tabindex: "0", hidden: hidden, "aria-label": "#{framework.capitalize} code", role: "region",
            data: { framework: framework, "site--home-target": "code" }) do
          raw safe(Rouge::Formatters::HTML.new.format(lexer.lex(source)))
        end
      end

      def heading(id, title, muted = nil)
        h2(id: "#{id}-h") do
          plain title
          if muted
            plain " "
            span(class: "muted") { muted }
          end
        end
      end

      def themes
        section(class: "section", id: "themes", "aria-labelledby": "themes-h") do
          div(class: "wrap") do
            div(class: "section-head") { heading("themes", "Eight themes, light and dark.", "Pick one and these components change with it.") }
            render ::Components::Site::Home::Studio.new
          end
        end
      end

      def frameworks
        section(class: "section ground-surface", id: "frameworks", "aria-labelledby": "frameworks-h",
                data: { moment: "iris-opens", "moment-opts": '{"from":"base"}' }) do
          div(class: "wrap") do
            div(class: "section-head") { heading("frameworks", "Five frameworks, one library.", "Each one has its own docs.") }
            div(class: "fw-grid fill") do
              framework_card("rails", "A generator copies the Phlex components into your app, with Stimulus for the behavior.", <<~RUBY, Rouge::Lexers::Ruby.new)
                # bin/rails g wabi:add tooltip
                render Tooltip.new do
                  render TooltipTrigger.new { "Save" }
                  render TooltipContent.new { "As CSV" }
                end
              RUBY
              framework_card("vue", "Components with v-model and types, in one package. Alpha on npm.", <<~VUE, Rouge::Lexers::HTML.new)
                <!-- import from "@wabikit/vue" -->
                <Tooltip>
                  <TooltipTrigger>Save</TooltipTrigger>
                  <TooltipContent>As CSV</TooltipContent>
                </Tooltip>
              VUE
              framework_card("angular", "Directives for your own elements, with signals and forms. Alpha on npm.", <<~HTML, Rouge::Lexers::AngularTemplate.new)
                <!-- import from "@wabikit/angular" -->
                <div wabiTooltip>
                  <button wabiTooltipTrigger>Save</button>
                  <div wabiTooltipContent>As CSV</div>
                </div>
              HTML
              framework_card("leptos", "Rust components with signals and server rendering. Alpha on crates.io.", <<~RUST, Rouge::Lexers::LeptosView.new)
                // use wabikit_leptos::*;
                <Tooltip>
                  <TooltipTrigger>"Save"</TooltipTrigger>
                  <TooltipContent>"As CSV"</TooltipContent>
                </Tooltip>
              RUST
              framework_card("dioxus", "Rust components with rsx! and signals, for the web. Alpha on crates.io.", <<~RUST, Rouge::Lexers::Dioxus.new)
                // use wabikit_dioxus::*;
                Tooltip {
                    TooltipTrigger { "Save" }
                    TooltipContent { "As CSV" }
                }
              RUST
            end
          end
        end
      end

      def framework_card(id, text, source, lexer)
        framework = ::Framework.find(id)
        a(class: "fw-card", href: framework.start_path) do
          div(class: "fw-card__head") do
            icon(framework, loading: "lazy")
            h3 { framework.name }
            span(class: "fw-card__status") { framework.status_label }
          end
          p { text }
          code { raw safe(Rouge::Formatters::HTML.new.format(lexer.lex(source))) }
        end
      end

      def how
        section(class: "section", id: "how", "aria-labelledby": "how-h") do
          div(class: "wrap grid grid--middle") do
            div(class: "span-5 stack-5") do
              heading("how", "Five frameworks share class names and themes")
              p(class: "t-lead") { "Both live in one place, and Zag.js handles keys and focus. A fix to a color reaches all five." }
              p { "Each framework gets components written its own way: Phlex classes in Rails, single components with v-model in Vue, directives with signals in Angular, typed props and signals in Leptos and Dioxus." }
              p { a(class: "link", href: "#{REPO}") { "Browse the repository" } }
            end
            div(class: "span-6 start-7") do
              div(class: "panel how__visual") do
                div(class: "dg", data: { diagram: true, icon_base: "/kit/icons/" }) do
                  script(type: "application/json") { raw safe(DIAGRAM.to_json) }
                end
              end
            end
          end
        end
      end

      def faq
        section(class: "section ground-surface", id: "questions", "aria-labelledby": "questions-h") do
          div(class: "wrap grid") do
            div(class: "span-5 stack-4") do
              heading("questions", "Questions about Wabi")
              ul(class: "needs") do
                need("ruby", "Rails", "Rails 8, Phlex and Tailwind CSS 4")
                need("vue", "Vue", "Vue 3.5 and Tailwind CSS 4")
                need("angular", "Angular", "Angular 22 and Tailwind CSS 4")
                need("leptos", "Leptos", "Leptos 0.8, Rust 1.88 and Tailwind CSS 4")
                need("rust", "Dioxus", "Dioxus 0.7, Rust 1.88 and Tailwind CSS 4")
              end
              p { a(class: "link", href: "#{REPO}/issues") { "Open an issue" } }
            end
            div(class: "faq span-6 start-7") do
              QUESTIONS.each do |question, answer|
                div(class: "faq__item") do
                  h3 { question }
                  p { answer }
                end
              end
            end
          end
        end
      end

      def need(icon, name, text)
        li do
          img(src: "/kit/icons/#{icon}.svg", alt: "", width: 32, height: 32, loading: "lazy", class: ("ink-icon" if icon == "rust"))
          strong { "#{name} version" }
          span { text }
        end
      end

      def closing
        footer(class: "footer closing footer--statement", id: "contact", "aria-labelledby": "close-h") do
          div(class: "wrap") do
            div(class: "closing__cta close--word") do
              div(class: "section-head--split") do
                div do
                  h2(id: "close-h") { "Add your first component" }
                  p(class: "t-lead") { "The docs start with the install and one button." }
                end
                primary "Read the docs"
              end
              p(class: "close__word", "aria-hidden": "true") { "Wabi" }
            end
            div(class: "closing__links") do
              div(class: "grid") do
                div(class: "span-2 stack-4") do
                  logo
                  p(class: "footer__lede") { "Open source UI components, MIT license." }
                  ul(class: "footer__project") do
                    { "GitHub" => REPO, "Issues" => "#{REPO}/issues", "Philosophy" => "/docs/philosophy" }.each { |text, href| li { a(href: href) { text } } }
                  end
                end
                footer_column("Rails", ["Getting started", "/docs/getting-started"], ["Components", "/docs/components"], ["Themes", "/docs/themes"])
                footer_column("Vue", ["Getting started", "/docs/vue/getting-started"], ["Components", "/docs/vue/components"], ["Theming", "/docs/vue/theming"])
                footer_column("Angular", ["Getting started", "/docs/angular/getting-started"], ["Components", "/docs/angular/components"], ["Theming", "/docs/angular/theming"])
                footer_column("Leptos", ["Getting started", "/docs/leptos/getting-started"], ["Components", "/docs/leptos/components"], ["Theming", "/docs/leptos/theming"])
                footer_column("Dioxus", ["Getting started", "/docs/dioxus/getting-started"], ["Components", "/docs/dioxus/components"], ["Theming", "/docs/dioxus/theming"])
              end
              div(class: "footer__legal") do
                span { "© 2026 Wabi" }
                span { "Framework names and logos belong to their owners." }
              end
            end
          end
        end
      end

      def footer_column(title, *links)
        div(class: "span-2 footer__col") do
          h3 { title }
          ul { links.each { |text, href| li { a(href: href) { text } } } }
        end
      end
    end
  end
end
