use dioxus::prelude::*;

use super::SelectionMode;
use crate::{
    Model,
    class::merge,
    icon::{CHECK, CHEVRON_RIGHT, FILE, FOLDER, FOLDER_OPEN, Icon},
    kinds,
    model::{Bound, use_model},
    part::use_first,
    recipes::tree_view,
    zag::{Props, Zag, strings, use_part, use_zag},
};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum TreeIcon {
    Folder,
    File,
}

#[derive(Clone, Debug, PartialEq)]
pub struct TreeNode {
    pub value: String,
    pub label: String,
    pub icon: Option<TreeIcon>,
    pub disabled: bool,
    /// `None` for a leaf; an empty list is an empty branch.
    pub children: Option<Vec<TreeNode>>,
}
impl TreeNode {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> Self {
        Self { value: value.into(), label: label.into(), icon: None, disabled: false, children: None }
    }
    pub fn icon(self, icon: TreeIcon) -> Self {
        Self { icon: Some(icon), ..self }
    }
    pub fn disabled(self) -> Self {
        Self { disabled: true, ..self }
    }
    pub fn children(self, children: Vec<TreeNode>) -> Self {
        Self { children: Some(children), ..self }
    }
}
impl From<&TreeNode> for Props {
    fn from(node: &TreeNode) -> Self {
        let props = Props::new().set("value", &*node.value).set("label", &*node.label).set("disabled", node.disabled);
        match &node.children {
            Some(children) => props.set_list("children", children.iter().map(Props::from)),
            None => props,
        }
    }
}

#[component]
pub fn TreeView(
    items: Vec<TreeNode>, #[props(into)] label: Option<String>,
    /// `Single` or `Multiple`.
    #[props(default)]
    selection_mode: SelectionMode, #[props(default)] with_checkboxes: bool,
    /// The values of the open branches.
    #[props(default, into)]
    expanded: Model<Vec<String>>,
    #[props(default, into)] selected: Model<Vec<String>>,
    /// The values of the checked leaves.
    #[props(default, into)]
    checked: Model<Vec<String>>, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let (expanded, selected, checked) = (use_model(expanded), use_model(selected), use_model(checked));
    let props = Props::new()
        .set("id", id)
        .set_list("items", items.iter().map(Props::from))
        .set("selectionMode", selection_mode.as_str())
        .set("checkboxes", with_checkboxes)
        .set("expanded", expanded.get())
        .set("selected", selected.get())
        .set("checked", checked.get());
    let zag = use_zag(kinds::tree_view, None, props, move |name, values| {
        let model = match name {
            "expanded" => expanded,
            "selected" => selected,
            _ => checked,
        };
        model.set(strings(values));
    });
    let root = use_part(zag, "root", Props::new());
    let caption = use_part(zag, "label", Props::new());
    let tree = use_part(zag, "tree", Props::new());
    rsx! {
        div { onmounted: root, class: merge(tree_view::ROOT, &class), ..attributes,
            if let Some(label) = label {
                div { onmounted: caption, class: tree_view::LABEL, {label} }
            }
            div { role: "tree", onmounted: tree, class: "space-y-0.5",
                Nodes { tree: Tree { zag, with_checkboxes, expanded }, nodes: items, parent: vec![] }
            }
        }
    }
}

#[derive(Clone, Copy, PartialEq)]
struct Tree {
    zag: Zag,
    with_checkboxes: bool,
    expanded: Bound<Vec<String>>,
}
/// Parts of a node come with its path.
fn at(path: &[u32]) -> Props {
    Props::new().set_list("indexPath", path.iter().copied())
}
fn indent(path: &[u32], own: &str) -> String {
    format!("--wabi-tv-pad:calc({} * 1rem + {own})", path.len() - 1)
}

#[component]
fn Nodes(tree: Tree, nodes: Vec<TreeNode>, parent: Vec<u32>) -> Element {
    let path = |index| parent.iter().copied().chain([index]).collect::<Vec<_>>();
    rsx! {
        for (index, node) in (0..).zip(nodes) {
            if node.children.is_some() {
                Branch { key: "{node.value}", tree, node, path: path(index) }
            } else {
                Leaf { key: "{node.value}", tree, node, path: path(index) }
            }
        }
    }
}

#[component]
fn Leaf(tree: Tree, node: TreeNode, path: Vec<u32>) -> Element {
    let item = use_part(tree.zag, "item", at(&path));
    let text = use_part(tree.zag, "itemText", at(&path));
    let indicator = use_part(tree.zag, "itemIndicator", at(&path));
    let style = indent(&path, "1.75rem");
    rsx! {
        div { role: "treeitem", onmounted: item, class: tree_view::ROOT_ROW_BASE,
            div { class: tree_view::ROOT_INDENT_BASE, style,
                if tree.with_checkboxes {
                    NodeCheckbox { zag: tree.zag, path }
                }
                {icon(node.icon)}
                span { onmounted: text, class: "truncate", {node.label} }
                span { onmounted: indicator, hidden: true, class: tree_view::ITEM_INDICATOR,
                    Icon { path: CHECK, class: "h-3.5 w-3.5" }
                }
            }
        }
    }
}

#[component]
fn Branch(tree: Tree, node: TreeNode, path: Vec<u32>) -> Element {
    let branch = use_part(tree.zag, "branch", at(&path));
    let control = use_part(tree.zag, "branchControl", at(&path));
    let trigger = use_part(tree.zag, "branchTrigger", at(&path));
    let indicator = use_part(tree.zag, "branchIndicator", at(&path));
    let text = use_part(tree.zag, "branchText", at(&path));
    let content = use_part(tree.zag, "branchContent", at(&path));
    let style = indent(&path, "0.5rem");
    let closed = use_first(!tree.expanded.peek().contains(&node.value));
    rsx! {
        div { role: "treeitem", onmounted: branch,
            div { onmounted: control, class: tree_view::ROOT_ROW_BASE,
                div { class: tree_view::ROOT_INDENT_BASE, style,
                    if tree.with_checkboxes {
                        NodeCheckbox { zag: tree.zag, path: path.clone() }
                    }
                    span { "aria-hidden": "true", onmounted: trigger, class: tree_view::BRANCH_TRIGGER,
                        span { onmounted: indicator, class: tree_view::BRANCH_INDICATOR,
                            Icon { path: CHEVRON_RIGHT, class: "h-3.5 w-3.5" }
                        }
                    }
                    {icon(node.icon)}
                    span { onmounted: text, class: "truncate", {node.label} }
                }
            }
            div { role: "group", onmounted: content, hidden: closed, class: "space-y-0.5",
                Nodes { tree, nodes: node.children.unwrap_or_default(), parent: path }
            }
        }
    }
}

#[component]
fn NodeCheckbox(zag: Zag, path: Vec<u32>) -> Element {
    let onmounted = use_part(zag, "checkbox", at(&path));
    rsx! {
        span { onmounted, class: tree_view::CHECKBOX,
            span { class: "hidden group-data-[state=checked]/cb:block",
                Icon { path: CHECK, class: "h-3.5 w-3.5" }
            }
            span { class: "hidden h-0.5 w-2 rounded bg-current group-data-[state=indeterminate]/cb:block" }
        }
    }
}

fn icon(icon: Option<TreeIcon>) -> Element {
    match icon {
        Some(TreeIcon::File) => rsx! {
            span { class: "shrink-0 text-muted-foreground",
                Icon { path: FILE, class: "h-4 w-4" }
            }
        },
        Some(TreeIcon::Folder) => rsx! {
            span { class: "shrink-0 text-muted-foreground",
                span { class: "group-data-[state=open]:hidden",
                    Icon { path: FOLDER, class: "h-4 w-4" }
                }
                span { class: "hidden group-data-[state=open]:block",
                    Icon { path: FOLDER_OPEN, class: "h-4 w-4" }
                }
            }
        },
        None => rsx! {},
    }
}
