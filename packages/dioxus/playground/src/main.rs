mod basics;
mod forms;
mod home;
mod navigation;
mod overlays;
mod pickers;
mod sidebar;

use dioxus::prelude::*;
use wabikit_dioxus::*;

const PAGES: [&str; 7] = ["home", "basics", "forms", "pickers", "overlays", "navigation", "sidebar"];

fn main() {
    dioxus::launch(App);
}

#[derive(Clone, PartialEq, Routable)]
enum Route {
    #[route("/?:page")]
    Page { page: String },
}

/// The fields a browser would send, as JSON, with the names of the files.
fn entries(event: &FormEvent) -> String {
    let field = |(name, value)| match value {
        FormValue::Text(value) => format!("[{name:?},{value:?}]"),
        FormValue::File(file) => format!("[{name:?},{:?}]", file.map(|file| file.name()).unwrap_or_default()),
    };
    format!("[{}]", event.values().into_iter().map(field).collect::<Vec<_>>().join(","))
}

/// Switches `data-<key>` of the page between two values.
fn toggle(key: &str, on: &str, off: &str) {
    document::eval(&format!("const d = document.documentElement.dataset; d.{key} = d.{key} === '{on}' ? '{off}' : '{on}'"));
}

#[component]
fn App() -> Element {
    // Effects run once the page works, also when the server rendered it.
    use_effect(|| _ = document::eval("document.documentElement.dataset.ready = ''"));
    rsx! { Router::<Route> {} }
}

#[component]
fn Page(page: String) -> Element {
    if page == "sidebar" {
        return rsx! { sidebar::SidebarPage {} };
    }
    let small = ButtonSize::Sm;
    let outline = ButtonAppearance::Outline;
    rsx! {
        main { class: "mx-auto grid max-w-3xl gap-10 p-10",
            header { class: "flex flex-wrap items-center gap-2",
                h1 { class: "mr-auto text-2xl font-semibold", "Wabi for Dioxus" }
                for name in PAGES {
                    a { key: "{name}", href: "/?page={name}", class: "text-sm underline", {name} }
                }
                Button { appearance: outline, size: small, onclick: |_| toggle("mode", "dark", "light"), "Dark" }
                Button { appearance: outline, size: small, onclick: |_| toggle("theme", "rose", "default"), "Rose" }
            }
            match page.as_str() {
                "basics" => rsx! { basics::Basics {} },
                "forms" => rsx! { forms::Forms {} },
                "pickers" => rsx! { pickers::Pickers {} },
                "overlays" => rsx! { overlays::Overlays {} },
                "navigation" => rsx! { navigation::Navigation {} },
                _ => rsx! { home::Home {} },
            }
        }
    }
}
