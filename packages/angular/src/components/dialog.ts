import * as dialog from "@zag-js/dialog"
import { booleanAttribute, computed, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Overlay, OverlayRoot } from "../lib/overlay"
import { injectRoot, Part, provideRoot } from "../lib/part"
import { injectZag, type PropTypes } from "../lib/zag"
import { WabiButton } from "./button"

/** Shared by Dialog, AlertDialog and Drawer. */
@Directive()
export abstract class DialogRoot extends OverlayRoot {
  readonly modal = input(true, { transform: booleanAttribute })
  protected readonly fixed: Partial<dialog.Props> = {}
  /** @internal */
  readonly api = injectZag(dialog.machine, dialog.connect, () => ({
    id: this.id(), open: this.open(), modal: this.modal(),
    onOpenChange: ({ open }) => this.open.set(open),
    ...this.fixed,
  })).api
}

@Directive()
export abstract class DialogPart extends Part {
  private readonly root = injectRoot(DialogRoot, "wabiDialog, wabiAlertDialog or wabiDrawer")
  protected abstract get(api: dialog.Api<PropTypes>): object
  protected override attrs() { return this.get(this.root.api()) }
}

@Directive()
export abstract class DialogOverlay extends Overlay {
  protected readonly root = injectRoot(DialogRoot, "wabiDialog, wabiAlertDialog or wabiDrawer")
  protected role() { return "dialog" }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return { ...this.root.api().getContentProps(), role: this.role() } }
}

/** Closes on click, unless a (click) listener calls preventDefault(). */
@Directive()
abstract class CloseButton extends WabiButton {
  private readonly root = injectRoot(DialogRoot, "wabiDialog, wabiAlertDialog or wabiDrawer")
  protected override selection = computed(() => ({ appearance: this.appearance() ?? "outline", size: this.size() }))
  protected override attrs() { return this.root.api().getCloseTriggerProps() }
}

const d = recipes.dialog
@Directive({ selector: "[wabiDialog]", exportAs: "wabiDialog", providers: [provideRoot(DialogRoot, () => WabiDialog)] })
export class WabiDialog extends DialogRoot {}
@Directive({ selector: "[wabiDialogTrigger]" })
export class WabiDialogTrigger extends DialogPart {
  protected get(api: dialog.Api<PropTypes>) { return api.getTriggerProps() }
}
@Directive({ selector: "[wabiDialogContent]" })
export class WabiDialogContent extends DialogOverlay {
  /** role="alertdialog"; see also wabiAlertDialog. */
  readonly alert = input(false, { transform: booleanAttribute })
  protected override role() { return this.alert() ? "alertdialog" : "dialog" }
  protected override backdrop = { recipe: d.backdrop, attrs: () => this.root.api().getBackdropProps() }
  protected override positioner = { recipe: d.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected override recipe() { return d.content }
}
@Directive({ selector: "[wabiDialogHeader]" })
export class WabiDialogHeader extends Part {
  protected override recipe() { return d.header }
}
@Directive({ selector: "[wabiDialogFooter]" })
export class WabiDialogFooter extends Part {
  protected override recipe() { return d.footer }
}
@Directive({ selector: "[wabiDialogTitle]" })
export class WabiDialogTitle extends DialogPart {
  protected override recipe() { return d.title }
  protected get(api: dialog.Api<PropTypes>) { return api.getTitleProps() }
}
@Directive({ selector: "[wabiDialogDescription]" })
export class WabiDialogDescription extends DialogPart {
  protected override recipe() { return d.description }
  protected get(api: dialog.Api<PropTypes>) { return api.getDescriptionProps() }
}
@Directive({ selector: "[wabiDialogCancel]" })
export class WabiDialogCancel extends CloseButton {}
/** Does not close: persist first, then set `open` to false. */
@Directive({ selector: "[wabiDialogAction]" })
export class WabiDialogAction extends WabiButton {}

const a = recipes.alert_dialog
@Directive({ selector: "[wabiAlertDialog]", exportAs: "wabiAlertDialog", providers: [provideRoot(DialogRoot, () => WabiAlertDialog)] })
export class WabiAlertDialog extends DialogRoot {
  // Needs an answer: a click outside does not close it and Cancel gets the focus.
  protected override readonly fixed = { role: "alertdialog", closeOnInteractOutside: false } as const
}
@Directive({ selector: "[wabiAlertDialogTrigger]" })
export class WabiAlertDialogTrigger extends DialogPart {
  protected get(api: dialog.Api<PropTypes>) { return api.getTriggerProps() }
}
@Directive({ selector: "[wabiAlertDialogContent]" })
export class WabiAlertDialogContent extends DialogOverlay {
  protected override role() { return "alertdialog" }
  protected override backdrop = { recipe: a.backdrop, attrs: () => this.root.api().getBackdropProps() }
  protected override positioner = { recipe: a.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected override recipe() { return a.content }
}
@Directive({ selector: "[wabiAlertDialogHeader]" })
export class WabiAlertDialogHeader extends Part {
  protected override recipe() { return a.header }
}
@Directive({ selector: "[wabiAlertDialogFooter]" })
export class WabiAlertDialogFooter extends Part {
  protected override recipe() { return a.footer }
}
@Directive({ selector: "[wabiAlertDialogTitle]" })
export class WabiAlertDialogTitle extends DialogPart {
  protected override recipe() { return a.title }
  protected get(api: dialog.Api<PropTypes>) { return api.getTitleProps() }
}
@Directive({ selector: "[wabiAlertDialogDescription]" })
export class WabiAlertDialogDescription extends DialogPart {
  protected override recipe() { return a.description }
  protected get(api: dialog.Api<PropTypes>) { return api.getDescriptionProps() }
}
@Directive({ selector: "[wabiAlertDialogCancel]" })
export class WabiAlertDialogCancel extends CloseButton {}
/** Does not close: persist first, then set `open` to false. */
@Directive({ selector: "[wabiAlertDialogAction]" })
export class WabiAlertDialogAction extends WabiButton {}

const w = recipes.drawer
@Directive({ selector: "[wabiDrawer]", exportAs: "wabiDrawer", providers: [provideRoot(DialogRoot, () => WabiDrawer)] })
export class WabiDrawer extends DialogRoot {}
@Directive({ selector: "[wabiDrawerTrigger]" })
export class WabiDrawerTrigger extends DialogPart {
  protected get(api: dialog.Api<PropTypes>) { return api.getTriggerProps() }
}
@Directive({ selector: "[wabiDrawerContent]" })
export class WabiDrawerContent extends DialogOverlay {
  readonly side = input<keyof typeof w.content_side.variants.value>("right")
  protected override backdrop = { recipe: w.backdrop, attrs: () => this.root.api().getBackdropProps() }
  // Closed it sits just off screen, where its shadow would still show.
  protected override recipeClass() {
    return `${w.content_base.base} ${w.content_side.variants.value[this.side()]} data-[state=closed]:shadow-none`
  }
}
@Directive({ selector: "[wabiDrawerHeader]" })
export class WabiDrawerHeader extends Part {
  protected override recipe() { return w.header }
}
@Directive({ selector: "[wabiDrawerFooter]" })
export class WabiDrawerFooter extends Part {
  protected override recipe() { return w.footer }
}
@Directive({ selector: "[wabiDrawerTitle]" })
export class WabiDrawerTitle extends DialogPart {
  protected override recipe() { return w.title }
  protected get(api: dialog.Api<PropTypes>) { return api.getTitleProps() }
}
@Directive({ selector: "[wabiDrawerDescription]" })
export class WabiDrawerDescription extends DialogPart {
  protected override recipe() { return w.description }
  protected get(api: dialog.Api<PropTypes>) { return api.getDescriptionProps() }
}
@Directive({ selector: "[wabiDrawerClose]" })
export class WabiDrawerClose extends CloseButton {
  protected override defaults() { return { "aria-label": "Close" } }
}
