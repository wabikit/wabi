use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let util = TreeNode::new("util", "util.rs").icon(TreeIcon::File);
    let lib = TreeNode::new("lib", "lib").icon(TreeIcon::Folder).children(vec![util]);
    let main = TreeNode::new("main", "main.rs").icon(TreeIcon::File);
    let files = vec![
        TreeNode::new("src", "src").icon(TreeIcon::Folder).children(vec![main, lib]),
        TreeNode::new("readme", "README.md").icon(TreeIcon::File),
    ];
    let selected = use_signal(Vec::<String>::new);

    rsx! {
        TreeView {
            items: files,
            selected,
            label: "Files",
            expanded: vec!["src"],
            class: "max-w-xs",
        }
    }
}
