import { ChangeDetectionStrategy, Component, signal } from "@angular/core"
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms"
import {
  WabiAlertDialog, WabiAlertDialogAction, WabiAlertDialogCancel, WabiAlertDialogContent, WabiAlertDialogTitle, WabiAlertDialogTrigger, WabiButton,
  WabiCheckbox, WabiContextMenu, WabiContextMenuContent, WabiContextMenuItem, WabiContextMenuTrigger, WabiDialog, WabiDialogAction, WabiDialogCancel,
  WabiDialogContent, WabiDialogDescription, WabiDialogFooter, WabiDialogHeader, WabiDialogTitle, WabiDialogTrigger, WabiDrawer, WabiDrawerClose,
  WabiDrawerContent, WabiDrawerTitle, WabiDrawerTrigger, WabiDropdownMenu, WabiDropdownMenuCheckboxItem, WabiDropdownMenuContent,
  WabiDropdownMenuItem, WabiDropdownMenuLabel, WabiDropdownMenuRadioGroup, WabiDropdownMenuRadioItem, WabiDropdownMenuSeparator,
  WabiDropdownMenuShortcut, WabiDropdownMenuSub, WabiDropdownMenuSubContent, WabiDropdownMenuSubTrigger, WabiDropdownMenuTrigger, WabiSelect,
  WabiSelectContent, WabiSelectItem, WabiSelectLabel, WabiSelectTrigger, WabiSelectValue,
} from "@wabikit/angular"

@Component({
  selector: "[pageHome]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule, ReactiveFormsModule,
    WabiAlertDialog, WabiAlertDialogAction, WabiAlertDialogCancel, WabiAlertDialogContent, WabiAlertDialogTitle, WabiAlertDialogTrigger, WabiButton,
    WabiCheckbox, WabiContextMenu, WabiContextMenuContent, WabiContextMenuItem, WabiContextMenuTrigger, WabiDialog, WabiDialogAction,
    WabiDialogCancel, WabiDialogContent, WabiDialogDescription, WabiDialogFooter, WabiDialogHeader, WabiDialogTitle, WabiDialogTrigger, WabiDrawer,
    WabiDrawerClose, WabiDrawerContent, WabiDrawerTitle, WabiDrawerTrigger, WabiDropdownMenu, WabiDropdownMenuCheckboxItem, WabiDropdownMenuContent,
    WabiDropdownMenuItem, WabiDropdownMenuLabel, WabiDropdownMenuRadioGroup, WabiDropdownMenuRadioItem, WabiDropdownMenuSeparator,
    WabiDropdownMenuShortcut, WabiDropdownMenuSub, WabiDropdownMenuSubContent, WabiDropdownMenuSubTrigger, WabiDropdownMenuTrigger, WabiSelect,
    WabiSelectContent, WabiSelectItem, WabiSelectLabel, WabiSelectTrigger, WabiSelectValue,
  ],
  host: { class: "contents" },
  templateUrl: "./home.html",
})
export class Home {
  readonly appearances = ["primary", "secondary", "outline", "ghost", "destructive", "link"] as const
  readonly fruits = signal([
    { value: "apple", label: "Apple" }, { value: "banana", label: "Banana" }, { value: "cherry", label: "Cherry", disabled: true },
  ])
  readonly fruit = signal("")
  readonly open = signal(false)
  readonly mounted = signal(true)
  readonly terms = signal(false)
  readonly some = signal(false)
  readonly grid = signal(false)
  readonly mode = signal<"light" | "dark">("light")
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
