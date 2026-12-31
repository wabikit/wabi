import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core"
import {
  WabiAlertDialog, WabiAlertDialogAction, WabiAlertDialogCancel, WabiAlertDialogContent, WabiAlertDialogDescription, WabiAlertDialogFooter,
  WabiAlertDialogHeader, WabiAlertDialogTitle, WabiAlertDialogTrigger, WabiButton, WabiCommand, WabiCommandDialog, WabiCommandEmpty, WabiCommandGroup,
  WabiCommandInput, WabiCommandItem, WabiCommandList, WabiCommandTrigger, WabiContextMenu, WabiContextMenuContent, WabiContextMenuItem,
  WabiContextMenuTrigger, WabiDrawer, WabiDrawerClose, WabiDrawerContent, WabiDrawerDescription, WabiDrawerTitle, WabiDrawerTrigger, WabiDropdownMenu,
  WabiDropdownMenuCheckboxItem, WabiDropdownMenuContent, WabiDropdownMenuItem, WabiDropdownMenuLabel, WabiDropdownMenuRadioGroup,
  WabiDropdownMenuRadioItem, WabiDropdownMenuSeparator, WabiDropdownMenuShortcut, WabiDropdownMenuSub, WabiDropdownMenuSubContent,
  WabiDropdownMenuSubTrigger, WabiDropdownMenuTrigger, WabiHoverCard, WabiHoverCardContent, WabiHoverCardTrigger, WabiPopover, WabiPopoverClose,
  WabiPopoverContent, WabiPopoverTrigger, WabiToaster, WabiTooltip, WabiTooltipContent, WabiTooltipTrigger, WabiToast,
} from "@wabikit/angular"

@Component({
  selector: "[pageOverlays]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WabiAlertDialog, WabiAlertDialogAction, WabiAlertDialogCancel, WabiAlertDialogContent, WabiAlertDialogDescription, WabiAlertDialogFooter,
    WabiAlertDialogHeader, WabiAlertDialogTitle, WabiAlertDialogTrigger, WabiButton, WabiCommand, WabiCommandDialog, WabiCommandEmpty,
    WabiCommandGroup, WabiCommandInput, WabiCommandItem, WabiCommandList, WabiCommandTrigger, WabiContextMenu, WabiContextMenuContent,
    WabiContextMenuItem, WabiContextMenuTrigger, WabiDrawer, WabiDrawerClose, WabiDrawerContent, WabiDrawerDescription, WabiDrawerTitle,
    WabiDrawerTrigger, WabiDropdownMenu, WabiDropdownMenuCheckboxItem, WabiDropdownMenuContent, WabiDropdownMenuItem, WabiDropdownMenuLabel,
    WabiDropdownMenuRadioGroup, WabiDropdownMenuRadioItem, WabiDropdownMenuSeparator, WabiDropdownMenuShortcut, WabiDropdownMenuSub,
    WabiDropdownMenuSubContent, WabiDropdownMenuSubTrigger, WabiDropdownMenuTrigger, WabiHoverCard, WabiHoverCardContent, WabiHoverCardTrigger,
    WabiPopover, WabiPopoverClose, WabiPopoverContent, WabiPopoverTrigger, WabiToaster, WabiTooltip, WabiTooltipContent, WabiTooltipTrigger,
  ],
  host: { class: "contents" },
  templateUrl: "./overlays.html",
})
export class Overlays {
  readonly toasts = inject(WabiToast)
  readonly log = signal<string[]>([])
  readonly grid = signal(false)
  readonly theme = signal<"light" | "dark">("light")
  add(entry: string) { this.log.update((log) => [...log, entry]) }
}
