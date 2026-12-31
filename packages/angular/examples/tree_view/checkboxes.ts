import { Component, signal } from "@angular/core"
import { WabiTreeView, type TreeNode } from "@wabikit/angular"

@Component({
  selector: "tree-view-checkboxes-example",
  imports: [WabiTreeView],
  template: `
    <div
      wabiTreeView
      [(checked)]="checked"
      [items]="files"
      label="Files to export"
      selectionMode="multiple"
      withCheckboxes
      [expanded]="['src']"
      class="max-w-xs"
    ></div>
  `,
})
export default class TreeViewCheckboxesExample {
  readonly files: TreeNode[] = [
    {
      value: "src", label: "src", icon: "folder", children: [
        { value: "main", label: "main.ts", icon: "file" },
        { value: "lib", label: "lib", icon: "folder", children: [{ value: "util", label: "util.ts", icon: "file" }] },
      ],
    },
    { value: "readme", label: "README.md", icon: "file" },
  ]
  readonly checked = signal(["main"])
}
