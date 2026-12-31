import { ChangeDetectionStrategy, Component, signal } from "@angular/core"
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms"
import * as wabi from "@wabikit/angular"

@Component({
  selector: "wabi-playground",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule, ReactiveFormsModule,
    wabi.WabiButton, wabi.WabiCheckbox,
    wabi.WabiDialog, wabi.WabiDialogTrigger, wabi.WabiDialogContent, wabi.WabiDialogHeader, wabi.WabiDialogFooter,
    wabi.WabiDialogTitle, wabi.WabiDialogDescription, wabi.WabiDialogCancel, wabi.WabiDialogAction,
    wabi.WabiAlertDialog, wabi.WabiAlertDialogTrigger, wabi.WabiAlertDialogContent, wabi.WabiAlertDialogTitle,
    wabi.WabiAlertDialogCancel, wabi.WabiAlertDialogAction,
    wabi.WabiDrawer, wabi.WabiDrawerTrigger, wabi.WabiDrawerContent, wabi.WabiDrawerTitle, wabi.WabiDrawerClose,
    wabi.WabiSelect, wabi.WabiSelectTrigger, wabi.WabiSelectValue, wabi.WabiSelectContent, wabi.WabiSelectItem, wabi.WabiSelectLabel,
    wabi.WabiDropdownMenu, wabi.WabiDropdownMenuTrigger, wabi.WabiDropdownMenuContent, wabi.WabiDropdownMenuItem,
    wabi.WabiDropdownMenuCheckboxItem, wabi.WabiDropdownMenuRadioGroup, wabi.WabiDropdownMenuRadioItem,
    wabi.WabiDropdownMenuSub, wabi.WabiDropdownMenuSubTrigger, wabi.WabiDropdownMenuSubContent,
    wabi.WabiDropdownMenuLabel, wabi.WabiDropdownMenuSeparator, wabi.WabiDropdownMenuShortcut,
    wabi.WabiContextMenu, wabi.WabiContextMenuTrigger, wabi.WabiContextMenuContent, wabi.WabiContextMenuItem,
  ],
  templateUrl: "./playground.html",
})
export class Playground {
  readonly appearances = ["primary", "secondary", "outline", "ghost", "destructive", "link"] as const
  readonly fruits = signal([
    { value: "apple", label: "Apple" }, { value: "banana", label: "Banana" }, { value: "cherry", label: "Cherry", disabled: true },
  ])
  readonly fruit = signal("")
  readonly open = signal(false)
  readonly mounted = signal(true)
  readonly terms = signal<boolean | "indeterminate">(false)
  readonly grid = signal(false)
  readonly mode = signal<string | undefined>("light")
  readonly log = signal<string[]>([])
  readonly submitted = signal("")
  model = "banana"
  readonly agree = new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue })

  add(entry: string) { this.log.update((log) => [...log, entry]) }
  submit(event: Event) {
    event.preventDefault()
    this.submitted.set(new URLSearchParams(new FormData(event.target as HTMLFormElement) as never).toString())
  }
}
