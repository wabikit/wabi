import * as treeView from "@zag-js/tree-view"
import { NgTemplateOutlet } from "@angular/common"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag, type Attrs } from "../lib/zag"

const r = recipes.tree_view

export interface TreeNode {
  value: string
  label: string
  icon?: "folder" | "file"
  disabled?: boolean
  children?: TreeNode[]
}
interface Position { node: TreeNode; indexPath: number[] }

@Component({
  selector: "[wabiTreeView]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, NgTemplateOutlet, Spread],
  template: `
    @if (label()) { <div [wabiSpread]="api().getLabelProps()" [class]="r.label.base">{{ label() }}</div> }
    <div [wabiSpread]="treeProps()" class="space-y-0.5">
      <ng-container [ngTemplateOutlet]="list" [ngTemplateOutletContext]="{ siblings: positions(items(), []) }" />
    </div>

    <ng-template #list let-siblings="siblings">
      @for (at of typed(siblings); track at.node.value) {
        @if (at.node.children; as children) {
          <div [wabiSpread]="branchProps(at)">
            <div [wabiSpread]="api().getBranchControlProps(at)" [class]="r.root_row_base.base">
              <div [class]="r.root_indent_base.base" [style.--wabi-tv-pad]="indent(at)">
                <ng-container [ngTemplateOutlet]="checkbox" [ngTemplateOutletContext]="{ at }" />
                <!-- The row itself is the keyboard target; this is only a mouse affordance. -->
                <span [wabiSpread]="triggerProps(at)" [class]="r.branch_trigger.base">
                  <span [wabiSpread]="api().getBranchIndicatorProps(at)" [class]="r.branch_indicator.base"><svg wabiIcon="chevronRight" class="h-3.5 w-3.5"></svg></span>
                </span>
                <ng-container [ngTemplateOutlet]="icon" [ngTemplateOutletContext]="{ at }" />
                <span [wabiSpread]="api().getBranchTextProps(at)" class="truncate">{{ at.node.label }}</span>
              </div>
            </div>
            <div [wabiSpread]="api().getBranchContentProps(at)" class="space-y-0.5">
              <ng-container [ngTemplateOutlet]="list" [ngTemplateOutletContext]="{ siblings: positions(children, at.indexPath) }" />
            </div>
          </div>
        } @else {
          <div [wabiSpread]="itemProps(at)" [class]="r.root_row_base.base">
            <div [class]="r.root_indent_base.base" [style.--wabi-tv-pad]="indent(at)">
              <ng-container [ngTemplateOutlet]="checkbox" [ngTemplateOutletContext]="{ at }" />
              <ng-container [ngTemplateOutlet]="icon" [ngTemplateOutletContext]="{ at }" />
              <span [wabiSpread]="api().getItemTextProps(at)" class="truncate">{{ at.node.label }}</span>
              <span [wabiSpread]="api().getItemIndicatorProps(at)" [class]="r.item_indicator.base"><svg wabiIcon="check" class="h-3.5 w-3.5"></svg></span>
            </div>
          </div>
        }
      }
    </ng-template>

    <ng-template #checkbox let-at="at">
      @if (withCheckboxes()) {
        <span [wabiSpread]="checkboxProps(at)" [class]="r.checkbox.base">
          <span class="hidden group-data-[state=checked]/cb:block"><svg wabiIcon="check" class="h-3.5 w-3.5"></svg></span>
          <span class="hidden h-0.5 w-2 rounded bg-current group-data-[state=indeterminate]/cb:block"></span>
        </span>
      }
    </ng-template>

    <ng-template #icon let-at="at">
      @if (at.node.icon === "file") {
        <span class="shrink-0 text-muted-foreground"><svg wabiIcon="file" class="h-4 w-4"></svg></span>
      } @else if (at.node.icon) {
        <span class="shrink-0 text-muted-foreground">
          <span class="group-data-[state=open]:hidden"><svg wabiIcon="folder" class="h-4 w-4"></svg></span>
          <span class="hidden group-data-[state=open]:block"><svg wabiIcon="folderOpen" class="h-4 w-4"></svg></span>
        </span>
      }
    </ng-template>
  `,
})
export class WabiTreeView extends Part {
  readonly id = input<string>()
  readonly items = input.required<TreeNode[]>()
  readonly label = input<string>()
  readonly selectionMode = input<"single" | "multiple">("single")
  readonly withCheckboxes = input(false, { transform: booleanAttribute })
  /** Values. Use [(expanded)], [(selected)] and [(checked)]. */
  readonly expanded = model<string[]>([])
  readonly selected = model<string[]>([])
  readonly checked = model<string[]>([])

  protected readonly r = r
  private readonly collection = computed(() =>
    treeView.collection<TreeNode>({
      rootNode: { value: "ROOT", label: "", children: this.items() },
      nodeToValue: (node) => node.value,
      nodeToString: (node) => node.label,
      nodeToChildren: (node) => node.children ?? [],
      isNodeDisabled: (node) => node.disabled === true,
    }))
  protected readonly api = injectZag(treeView.machine, treeView.connect<any, any>, () => ({
    id: this.id(), collection: this.collection() as any, selectionMode: this.selectionMode(),
    expandedValue: this.expanded(), selectedValue: this.selected(), checkedValue: this.checked(),
    onExpandedChange: ({ expandedValue }: { expandedValue: string[] }) => this.expanded.set(expandedValue),
    onSelectionChange: ({ selectedValue }: { selectedValue: string[] }) => this.selected.set(selectedValue),
    onCheckedChange: ({ checkedValue }: { checkedValue: string[] }) => this.checked.set(checkedValue),
  })).api

  protected typed(siblings: unknown) { return siblings as Position[] }
  protected positions(nodes: TreeNode[], parent: number[]): Position[] { return nodes.map((node, i) => ({ node, indexPath: [...parent, i] })) }
  protected indent({ node, indexPath }: Position) { return `calc(${indexPath.length - 1} * 1rem + ${node.children ? "0.5rem" : "1.75rem"})` }

  private ariaChecked(at: Position) {
    if (!this.withCheckboxes()) return {}
    const { checked } = this.api().getNodeState(at)
    return { "aria-checked": checked === "indeterminate" ? "mixed" : checked }
  }
  protected branchProps(at: Position) { return { ...this.api().getBranchProps(at), ...this.ariaChecked(at) } }
  protected itemProps(at: Position) { return { ...this.api().getItemProps(at), ...this.ariaChecked(at) } }
  protected triggerProps(at: Position) { return { ...this.api().getBranchTriggerProps(at), role: null, "aria-hidden": "true" } }
  // Mouse only: the state is on the treeitem and Space toggles it. A checkbox
  // role here would nest it inside the row's button.
  protected checkboxProps(at: Position) {
    return { ...this.api().getNodeCheckboxProps(at), role: null, tabIndex: null, "aria-checked": null, "aria-hidden": "true" }
  }
  protected readonly treeProps = computed(() => {
    const props = this.api().getTreeProps() as Attrs
    return {
      ...props,
      onKeyDown: (event: KeyboardEvent) => {
        this.toggleWithSpace(event)
        props["onKeyDown"]?.(event)
      },
    }
  })
  // Zag's Space selects, which would leave the checkboxes to the mouse.
  private toggleWithSpace(event: KeyboardEvent) {
    const row = (event.target as Element).closest<HTMLElement>("[data-part=branch-control], [data-part=item]")
    if (!this.withCheckboxes() || event.key !== " " || !row || "disabled" in row.dataset) return
    event.preventDefault()
    this.api().toggleChecked(row.dataset["value"]!, row.dataset["part"] === "branch-control")
  }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
