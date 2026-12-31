import { Component, signal } from "@angular/core"
import { WabiTreeView, type TreeNode } from "@wabikit/angular"

@Component({
  selector: "tree-view-example",
  imports: [WabiTreeView],
  template: `
    <div wabiTreeView [(selected)]="selected" [items]="files" label="Files" [expanded]="['src']" class="max-w-xs"></div>
  `,
})
export default class TreeViewExample {
  readonly files: TreeNode[] = [
    {
      value: "src", label: "src", icon: "folder", children: [
        { value: "main", label: "main.ts", icon: "file" },
        { value: "lib", label: "lib", icon: "folder", children: [{ value: "util", label: "util.ts", icon: "file" }] },
      ],
    },
    { value: "readme", label: "README.md", icon: "file" },
  ]
  readonly selected = signal<string[]>([])
}
