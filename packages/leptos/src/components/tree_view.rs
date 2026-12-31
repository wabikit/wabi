use leptos::prelude::*;

use super::{SelectionMode, slider::array};
use crate::{
    Model,
    class::merge,
    icon::{CHECK, CHEVRON_RIGHT, FILE, FOLDER, FOLDER_OPEN, Icon},
    kinds,
    recipes::tree_view,
    zag::{Attach, Props, Zag, attach, optional, strings},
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
    fn props(&self) -> Props {
        let props = Props::new().set("value", &*self.value).set("label", &*self.label).set("disabled", self.disabled);
        match &self.children {
            Some(children) => props.set("children", array(children.iter().map(Self::props))),
            None => props,
        }
    }
}

#[component]
pub fn TreeView(
    #[prop(into)] items: Signal<Vec<TreeNode>>, #[prop(optional, into)] label: MaybeProp<String>,
    /// `Single` or `Multiple`.
    #[prop(optional)]
    selection_mode: SelectionMode, #[prop(optional)] with_checkboxes: bool,
    /// The values of the open branches.
    #[prop(optional, into)]
    expanded: Model<Vec<String>>,
    #[prop(optional, into)] selected: Model<Vec<String>>,
    /// The values of the checked leaves.
    #[prop(optional, into)]
    checked: Model<Vec<String>>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("items", items.with(|items| array(items.iter().map(TreeNode::props))))
            .set("selectionMode", selection_mode.as_str())
            .set("checkboxes", with_checkboxes)
            .set("expanded", expanded.get())
            .set("selected", selected.get())
            .set("checked", checked.get())
    };
    let zag = Zag::new(kinds::tree_view, None, props, move |name, values| {
        let model = match name {
            "expanded" => expanded,
            "selected" => selected,
            _ => checked,
        };
        model.set(strings(values));
    });
    let tree = Tree { zag, with_checkboxes, expanded };
    let caption = move || label.get().map(|label| view! { <div use:attach=zag.part("label") class=tree_view::LABEL>{label}</div> });
    view! {
        <div use:attach=zag.part("root") class=move || merge(tree_view::ROOT, class)>
            {caption} <div role="tree" use:attach=zag.part("tree") class="space-y-0.5">
                {move || tree.nodes(items.get(), &[])}
            </div>
        </div>
    }
}

#[derive(Clone, Copy)]
struct Tree {
    zag: Zag,
    with_checkboxes: bool,
    expanded: Model<Vec<String>>,
}
impl Tree {
    fn nodes(self, nodes: Vec<TreeNode>, parent: &[u32]) -> AnyView {
        let node = |(index, node)| self.node(node, parent.iter().copied().chain([index]).collect());
        (0..).zip(nodes).map(node).collect_view().into_any()
    }

    fn node(self, node: TreeNode, path: Vec<u32>) -> AnyView {
        let part = |name| self.part(name, &path);
        let depth = path.len() - 1;
        let indent = format!("calc({depth} * 1rem + {})", if node.children.is_some() { "0.5rem" } else { "1.75rem" });
        let checkbox = self.with_checkboxes.then(|| {
            view! {
                <span use:attach=part("checkbox") class=tree_view::CHECKBOX>
                    <span class="hidden group-data-[state=checked]/cb:block">
                        <Icon path=CHECK class="h-3.5 w-3.5" />
                    </span>
                    <span class="hidden h-0.5 w-2 rounded bg-current group-data-[state=indeterminate]/cb:block"></span>
                </span>
            }
        });
        let Some(children) = node.children else {
            return view! {
                <div role="treeitem" use:attach=part("item") class=tree_view::ROOT_ROW_BASE>
                    <div class=tree_view::ROOT_INDENT_BASE style=("--wabi-tv-pad", indent)>
                        {checkbox}
                        {icon(node.icon)}
                        <span use:attach=part("itemText") class="truncate">
                            {node.label}
                        </span>
                        <span use:attach=part("itemIndicator") hidden class=tree_view::ITEM_INDICATOR>
                            <Icon path=CHECK class="h-3.5 w-3.5" />
                        </span>
                    </div>
                </div>
            }
            .into_any();
        };
        let closed = !self.expanded.get_untracked().contains(&node.value);
        view! {
            <div role="treeitem" use:attach=part("branch")>
                <div use:attach=part("branchControl") class=tree_view::ROOT_ROW_BASE>
                    <div class=tree_view::ROOT_INDENT_BASE style=("--wabi-tv-pad", indent)>
                        {checkbox}
                        <span aria-hidden="true" use:attach=part("branchTrigger") class=tree_view::BRANCH_TRIGGER>
                            <span use:attach=part("branchIndicator") class=tree_view::BRANCH_INDICATOR>
                                <Icon path=CHEVRON_RIGHT class="h-3.5 w-3.5" />
                            </span>
                        </span>
                        {icon(node.icon)}
                        <span use:attach=part("branchText") class="truncate">
                            {node.label}
                        </span>
                    </div>
                </div>
                <div role="group" use:attach=part("branchContent") hidden=closed class="space-y-0.5">
                    {self.nodes(children, &path)}
                </div>
            </div>
        }
        .into_any()
    }

    fn part(self, name: &'static str, path: &[u32]) -> Attach {
        let path = path.to_vec();
        self.zag.part_with(name, move || Props::new().set("indexPath", array(path.iter().copied())))
    }
}

fn icon(icon: Option<TreeIcon>) -> impl IntoView {
    icon.map(|icon| match icon {
        TreeIcon::File => view! {
            <span class="shrink-0 text-muted-foreground">
                <Icon path=FILE class="h-4 w-4" />
            </span>
        }
        .into_any(),
        TreeIcon::Folder => view! {
            <span class="shrink-0 text-muted-foreground">
                <span class="group-data-[state=open]:hidden">
                    <Icon path=FOLDER class="h-4 w-4" />
                </span>
                <span class="hidden group-data-[state=open]:block">
                    <Icon path=FOLDER_OPEN class="h-4 w-4" />
                </span>
            </span>
        }
        .into_any(),
    })
}
