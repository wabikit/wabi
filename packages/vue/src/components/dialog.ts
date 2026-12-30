import * as dialog from "@zag-js/dialog"
import type { PropTypes } from "@zag-js/vue"
import { computed, h, type ComputedRef, type PropType, type VNode } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { usePortal, visibility } from "../lib/overlay"
import { mergeAttrs, part, type NoVariants } from "../lib/part"
import type { Recipe } from "../lib/recipe"
import { openEmits, openProps, portalProp, useZag } from "../lib/zag"

interface DialogContext {
  api: ComputedRef<dialog.Api<PropTypes>>
  portal: ComputedRef<boolean>
}
/** @internal */
export const dialogContext = createContext<DialogContext>("Dialog")

/** Shared by Dialog, AlertDialog, Drawer and Command. */
export function dialogRoot(name: string, fixed: Partial<dialog.Props> = {}) {
  return part(name, "div", {
    props: { ...openProps, ...portalProp, modal: { type: Boolean, default: true } },
    emits: openEmits,
    setup(props, { emit, expose }) {
      const { api } = useZag(dialog.machine, dialog.connect, () => ({
        id: props.id, open: props.open, defaultOpen: props.defaultOpen, modal: props.modal,
        onOpenChange: ({ open }) => emit("update:open", open),
        ...fixed,
      }))
      dialogContext.provide({ api, portal: computed(() => props.portal) })
      const open = () => api.value.setOpen(true)
      const close = () => api.value.setOpen(false)
      expose({ open, close })
      return (slot) => ({ attrs: { id: props.id }, children: slot({ isOpen: api.value.open, open, close }) })
    },
  })
}

export function dialogPart<T extends "button" | "h2" | "p">(
  name: string, tag: T, get: (api: dialog.Api<PropTypes>) => object, recipe?: NoVariants, defaults?: Record<string, unknown>,
) {
  return part(name, tag, {
    recipe, defaults,
    setup() {
      const { api } = dialogContext.use()
      return () => ({ attrs: get(api.value) })
    },
  })
}

/** Closes on click. A caller's @click can preventDefault() to stay open. */
export const dialogClose = (name: string, defaults: Record<string, unknown> = {}) =>
  part(name, "button", {
    recipe: { ...recipes.button.root, defaults: { appearance: "outline", size: "md" } },
    defaults,
    setup() {
      const { api } = dialogContext.use()
      return () => ({ attrs: api.value.getCloseTriggerProps() })
    },
  })

/** Backdrop + (optional) positioner around the content, moved under <body>. */
export function useDialogContent(backdrop: Recipe, positioner?: Recipe) {
  const { api, portal } = dialogContext.use()
  const teleport = usePortal(() => portal.value)
  return {
    attrs: (role: string) => ({ ...api.value.getContentProps(), role, ...visibility(api.value.open) }),
    wrap: (el: VNode) =>
      teleport(
        h("div", mergeAttrs(api.value.getBackdropProps(), { hidden: false, class: backdrop.base })),
        positioner ? h("div", mergeAttrs(api.value.getPositionerProps(), { class: positioner.base }), [el]) : el,
      ),
  }
}

const r = recipes.dialog
export const Dialog = dialogRoot("Dialog")
export const DialogTrigger = dialogPart("DialogTrigger", "button", (api) => api.getTriggerProps())
export const DialogContent = part("DialogContent", "div", {
  recipe: r.content,
  props: { /** role="alertdialog"; see also AlertDialog. */ alert: Boolean },
  setup(props) {
    const content = useDialogContent(r.backdrop, r.positioner)
    return () => ({ attrs: content.attrs(props.alert ? "alertdialog" : "dialog"), wrap: content.wrap })
  },
})
export const DialogHeader = part("DialogHeader", "div", { recipe: r.header })
export const DialogFooter = part("DialogFooter", "div", { recipe: r.footer })
export const DialogTitle = dialogPart("DialogTitle", "h2", (api) => api.getTitleProps(), r.title)
export const DialogDescription = dialogPart("DialogDescription", "p", (api) => api.getDescriptionProps(), r.description)
export const DialogCancel = dialogClose("DialogCancel")
/** Does not close: persist first, then call `close` from the root's slot. */
export const DialogAction = part("DialogAction", "button", { recipe: recipes.button.root })

const a = recipes.alert_dialog
/** Needs an answer: a click outside does not close it and Cancel gets the focus. */
export const AlertDialog = dialogRoot("AlertDialog", { role: "alertdialog", closeOnInteractOutside: false })
export const AlertDialogTrigger = dialogPart("AlertDialogTrigger", "button", (api) => api.getTriggerProps())
export const AlertDialogContent = part("AlertDialogContent", "div", {
  recipe: a.content,
  setup() {
    const content = useDialogContent(a.backdrop, a.positioner)
    return () => ({ attrs: content.attrs("alertdialog"), wrap: content.wrap })
  },
})
export const AlertDialogHeader = part("AlertDialogHeader", "div", { recipe: a.header })
export const AlertDialogFooter = part("AlertDialogFooter", "div", { recipe: a.footer })
export const AlertDialogTitle = dialogPart("AlertDialogTitle", "h2", (api) => api.getTitleProps(), a.title)
export const AlertDialogDescription = dialogPart("AlertDialogDescription", "p", (api) => api.getDescriptionProps(), a.description)
export const AlertDialogCancel = dialogClose("AlertDialogCancel")
export const AlertDialogAction = part("AlertDialogAction", "button", { recipe: recipes.button.root })

const d = recipes.drawer
export const Drawer = dialogRoot("Drawer")
export const DrawerTrigger = dialogPart("DrawerTrigger", "button", (api) => api.getTriggerProps())
export const DrawerContent = part("DrawerContent", "div", {
  props: { side: { type: String as PropType<keyof typeof d.content_side.variants.value>, default: "right" } },
  setup(props) {
    const content = useDialogContent(d.backdrop)
    return () => ({
      // Closed it sits just off screen, where its shadow would still show.
      class: [d.content_base.base, d.content_side.variants.value[props.side], "data-[state=closed]:shadow-none"],
      attrs: content.attrs("dialog"),
      wrap: content.wrap,
    })
  },
})
export const DrawerHeader = part("DrawerHeader", "div", { recipe: d.header })
export const DrawerFooter = part("DrawerFooter", "div", { recipe: d.footer })
export const DrawerTitle = dialogPart("DrawerTitle", "h2", (api) => api.getTitleProps(), d.title)
export const DrawerDescription = dialogPart("DrawerDescription", "p", (api) => api.getDescriptionProps(), d.description)
export const DrawerClose = dialogClose("DrawerClose", { "aria-label": "Close" })
