import * as treeView from "@zag-js/tree-view"
import { computed, h, type PropType, type VNode } from "vue"
import { recipes } from "../generated/recipes"
import { checkIcon, chevronRight, fileIcon, folderIcon, folderOpenIcon } from "../lib/icons"
import { mergeAttrs, part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.tree_view

export interface TreeNode {
  value: string
  label: string
  icon?: "folder" | "file"
  disabled?: boolean
  children?: TreeNode[]
}
const values = Array as PropType<string[]>

export const TreeView = part("TreeView", "div", {
  recipe: r.root,
  props: {
    id: String,
    items: { type: Array as PropType<TreeNode[]>, required: true as const },
    label: String,
    selectionMode: { type: String as PropType<"single" | "multiple">, default: "single" },
    withCheckboxes: Boolean,
    expanded: values, defaultExpanded: values,
    selected: values, defaultSelected: values,
    checked: values, defaultChecked: values,
  },
  emits: {
    "update:expanded": (_values: string[]) => true,
    "update:selected": (_values: string[]) => true,
    "update:checked": (_values: string[]) => true,
  },
  setup(props, { emit }) {
    const collection = computed(() =>
      treeView.collection<TreeNode>({
        rootNode: { value: "ROOT", label: "", children: props.items },
        nodeToValue: (node) => node.value,
        nodeToString: (node) => node.label,
        nodeToChildren: (node) => node.children ?? [],
        isNodeDisabled: (node) => node.disabled === true,
      }),
    )
    const { api } = useZag(treeView.machine, treeView.connect, () => ({
      id: props.id, collection: collection.value as any, selectionMode: props.selectionMode,
      expandedValue: props.expanded, defaultExpandedValue: props.defaultExpanded,
      selectedValue: props.selected, defaultSelectedValue: props.defaultSelected,
      checkedValue: props.checked, defaultCheckedValue: props.defaultChecked,
      onExpandedChange: ({ expandedValue }) => emit("update:expanded", expandedValue),
      onSelectionChange: ({ selectedValue }) => emit("update:selected", selectedValue),
      onCheckedChange: ({ checkedValue }) => emit("update:checked", checkedValue),
    }))

    const renderIcon = (node: TreeNode) => {
      if (!node.icon) return null
      const icons = node.icon === "file"
        ? [fileIcon()]
        : [
            h("span", { class: "group-data-[state=open]:hidden" }, [folderIcon()]),
            h("span", { class: "hidden group-data-[state=open]:block" }, [folderOpenIcon()]),
          ]
      return h("span", { class: "shrink-0 text-muted-foreground" }, icons)
    }

    const renderNode = (node: TreeNode, indexPath: number[]): VNode => {
      const at = { node, indexPath }
      const branch = !!node.children
      const { checked } = api.value.getNodeState(at)
      const ariaChecked = props.withCheckboxes ? { "aria-checked": checked === "indeterminate" ? "mixed" : checked } : {}
      const row = (...content: unknown[]) =>
        h("div", {
          class: r.root_indent_base.base,
          style: { "--wabi-tv-pad": `calc(${indexPath.length - 1} * 1rem + ${branch ? "0.5rem" : "1.75rem"})` },
        }, [
          props.withCheckboxes &&
            // Mouse only: the state is on the treeitem and Space toggles it. A
            // checkbox role here would nest it inside the row's button.
            h("span", mergeAttrs(api.value.getNodeCheckboxProps(at), { role: null, tabIndex: null, "aria-checked": null, "aria-hidden": "true", class: r.checkbox.base }), [
              h("span", { class: "hidden group-data-[state=checked]/cb:block" }, [checkIcon("h-3.5 w-3.5")]),
              h("span", { class: "hidden h-0.5 w-2 rounded bg-current group-data-[state=indeterminate]/cb:block" }),
            ]),
          ...content,
        ] as any)

      if (!branch) {
        return h("div", mergeAttrs(api.value.getItemProps(at), ariaChecked, { key: node.value, class: r.root_row_base.base }), [
          row(
            renderIcon(node),
            h("span", mergeAttrs(api.value.getItemTextProps(at), { class: "truncate" }), node.label),
            h("span", mergeAttrs(api.value.getItemIndicatorProps(at), { class: r.item_indicator.base }), [checkIcon("h-3.5 w-3.5")]),
          ),
        ])
      }
      return h("div", mergeAttrs(api.value.getBranchProps(at), ariaChecked, { key: node.value }), [
        h("div", mergeAttrs(api.value.getBranchControlProps(at), { class: r.root_row_base.base }), [
          row(
            // The row itself is the keyboard target; this is only a mouse affordance.
            h("span", mergeAttrs(api.value.getBranchTriggerProps(at), { role: null, "aria-hidden": "true", class: r.branch_trigger.base }), [
              h("span", mergeAttrs(api.value.getBranchIndicatorProps(at), { class: r.branch_indicator.base }), [chevronRight("h-3.5 w-3.5")]),
            ]),
            renderIcon(node),
            h("span", mergeAttrs(api.value.getBranchTextProps(at), { class: "truncate" }), node.label),
          ),
        ]),
        h("div", mergeAttrs(api.value.getBranchContentProps(at), { class: "space-y-0.5" }),
          node.children!.map((child, i) => renderNode(child, [...indexPath, i]))),
      ])
    }

    // Zag's Space selects, which would leave the checkboxes to the mouse.
    const onKeydown = (event: KeyboardEvent) => {
      const row = (event.target as Element).closest<HTMLElement>("[data-part=branch-control], [data-part=item]")
      if (!props.withCheckboxes || event.key !== " " || !row || "disabled" in row.dataset) return
      event.preventDefault()
      api.value.toggleChecked(row.dataset.value!, row.dataset.part === "branch-control")
    }

    return () => ({
      attrs: api.value.getRootProps(),
      children: [
        props.label && h("div", mergeAttrs(api.value.getLabelProps(), { class: r.label.base }), props.label),
        h("div", mergeAttrs({ onKeydown }, api.value.getTreeProps(), { class: "space-y-0.5" }), props.items.map((node, i) => renderNode(node, [i]))),
      ],
    })
  },
})
