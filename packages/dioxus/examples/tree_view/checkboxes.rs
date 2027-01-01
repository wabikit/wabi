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
    let checked = use_signal(|| vec!["main".to_string()]);

    rsx! {
        TreeView {
            items: files,
            checked,
            label: "Files to export",
            selection_mode: SelectionMode::Multiple,
            with_checkboxes: true,
            expanded: vec!["src"],
            class: "max-w-xs",
        }
    }
}
