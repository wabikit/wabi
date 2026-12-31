mod home;

#[cfg(feature = "ssr")]
fn main() {
    use leptos::prelude::*;
    // What a server would send: the page that `hydrate` takes over.
    println!("{}", Owner::new().with(|| home::App().to_html()));
}

#[cfg(not(feature = "ssr"))]
fn main() {
    console_error_panic_hook::set_once();
    #[cfg(feature = "csr")]
    leptos::mount::mount_to_body(home::App);
    #[cfg(feature = "hydrate")]
    leptos::mount::hydrate_body(home::App);
}
