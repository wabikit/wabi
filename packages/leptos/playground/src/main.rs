mod basics;
mod forms;
mod home;
mod navigation;
mod overlays;
mod pickers;
mod sidebar;

use leptos::{ev, prelude::*, wasm_bindgen::JsCast};
use wabikit_leptos::*;

const PAGES: [&str; 7] = ["home", "basics", "forms", "pickers", "overlays", "navigation", "sidebar"];

fn form_data(event: &ev::SubmitEvent) -> web_sys::FormData {
    let form: web_sys::HtmlFormElement = event.target().unwrap().unchecked_into();
    web_sys::FormData::new_with_form(&form).unwrap()
}
/// The fields a browser would send.
fn encode(event: &ev::SubmitEvent) -> String {
    web_sys::UrlSearchParams::new_with_str_sequence_sequence(&form_data(event)).unwrap().to_string().into()
}
/// The same as JSON, with the names of the files.
fn entries(event: &ev::SubmitEvent) -> String {
    let list = js_sys::Array::from(&form_data(event));
    for entry in list.iter() {
        let entry: js_sys::Array = entry.unchecked_into();
        if let Ok(file) = entry.get(1).dyn_into::<web_sys::File>() {
            entry.set(1, file.name().into());
        }
    }
    js_sys::JSON::stringify(&list).unwrap().into()
}

/// Switches `data-<key>` of the page between two values.
fn toggle(key: &'static str, on: &'static str, off: &'static str) {
    let root: web_sys::HtmlElement = document().document_element().unwrap().unchecked_into();
    let data = root.dataset();
    data.set(key, if data.get(key).as_deref() == Some(on) { off } else { on }).unwrap();
}

#[component]
fn App(page: String) -> impl IntoView {
    if page == "sidebar" {
        return view! { <sidebar::SidebarPage /> }.into_any();
    }
    let link = |name: &str| view! { <a href=format!("/?page={name}") class="text-sm underline">{name.to_string()}</a> };
    view! {
        <main class="mx-auto grid max-w-3xl gap-10 p-10">
            <header class="flex flex-wrap items-center gap-2">
                <h1 class="mr-auto text-2xl font-semibold">"Wabi for Leptos"</h1>
                {PAGES.map(link).collect_view()}
                <Button appearance=ButtonAppearance::Outline size=ButtonSize::Sm on:click=|_| toggle("mode", "dark", "light")>
                    "Dark"
                </Button>
                <Button appearance=ButtonAppearance::Outline size=ButtonSize::Sm on:click=|_| toggle("theme", "rose", "default")>
                    "Rose"
                </Button>
            </header>
            {match page.as_str() {
                "basics" => view! { <basics::Basics /> }.into_any(),
                "forms" => view! { <forms::Forms /> }.into_any(),
                "pickers" => view! { <pickers::Pickers /> }.into_any(),
                "overlays" => view! { <overlays::Overlays /> }.into_any(),
                "navigation" => view! { <navigation::Navigation /> }.into_any(),
                _ => view! { <home::Home /> }.into_any(),
            }}
        </main>
    }
    .into_any()
}

#[cfg(feature = "ssr")]
fn main() {
    // What a server would send: the page that `hydrate` takes over.
    let page = std::env::args().nth(1).unwrap_or_default();
    println!("{}", Owner::new().with(|| App(AppProps { page }).to_html()));
}

#[cfg(not(feature = "ssr"))]
fn main() {
    console_error_panic_hook::set_once();
    let search = window().location().search().unwrap();
    let page = web_sys::UrlSearchParams::new_with_str(&search).unwrap().get("page").unwrap_or_default();
    let app = move || App(AppProps { page });
    #[cfg(feature = "csr")]
    leptos::mount::mount_to_body(app);
    #[cfg(feature = "hydrate")]
    leptos::mount::hydrate_body(app);
    document().document_element().unwrap().set_attribute("data-ready", "").unwrap();
}
