import * as fileUpload from "@zag-js/file-upload"
import type { PropTypes } from "@zag-js/vue"
import { h, onBeforeUnmount, onMounted, ref, type ComputedRef, type PropType, type Ref } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { mergeAttrs, part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.file_upload
const context = createContext<{ api: ComputedRef<fileUpload.Api<PropTypes>>; hasTrigger: Ref<boolean> }>("FileUpload")

function humanSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB"]
  let i = 0
  for (; bytes >= 1024 && i < units.length - 1; i++) bytes /= 1024
  return `${bytes.toFixed(bytes < 10 && i > 0 ? 1 : 0)} ${units[i]}`
}

/** Use v-model with an array of File. */
export const FileUpload = part("FileUpload", "div", {
  recipe: r.root,
  props: {
    id: String, name: String, modelValue: Array as PropType<File[]>,
    accept: [String, Array] as PropType<string | string[]>,
    maxFiles: { type: Number, default: 1 }, /** Bytes. */ maxSize: Number, disabled: Boolean,
  },
  emits: { "update:modelValue": (_files: File[]) => true, reject: (_files: fileUpload.FileRejection[]) => true },
  setup(props, { emit }) {
    const { api } = useZag(fileUpload.machine, fileUpload.connect, () => ({
      id: props.id,
      name: props.name && props.maxFiles > 1 && !props.name.endsWith("[]") ? `${props.name}[]` : props.name,
      accept: props.accept as any, maxFiles: props.maxFiles, maxFileSize: props.maxSize, disabled: props.disabled,
      acceptedFiles: props.modelValue,
      onFileAccept: ({ files }) => emit("update:modelValue", files),
      onFileReject: ({ files }) => files.length > 0 && emit("reject", files),
    }))
    context.provide({ api, hasTrigger: ref(false) })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [h("input", api.value.getHiddenInputProps() as object), slot()],
    })
  },
})
/** A button, unless it contains a FileUploadTrigger; clicking anywhere opens the file dialog either way. */
export const FileUploadDropzone = part("FileUploadDropzone", "div", {
  recipe: r.dropzone,
  setup(_, { attrs }) {
    const { api, hasTrigger } = context.use()
    const el = ref<HTMLElement>()
    onMounted(() => { hasTrigger.value = !!el.value?.querySelector("[data-part=trigger]") })
    return () => {
      const label = attrs["aria-label"]
      const dropzone = { ...api.value.getDropzoneProps(), ref: el }
      return { attrs: hasTrigger.value ? { ...dropzone, role: "group", tabindex: null, tabIndex: null, "aria-label": label ?? "File drop area" } : { ...dropzone, "aria-label": label ?? null } }
    }
  },
})
export const FileUploadTrigger = part("FileUploadTrigger", "button", {
  recipe: r.trigger,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getTriggerProps() })
  },
})
export const FileUploadList = part("FileUploadList", "ul", {
  recipe: r.list,
  defaults: { "aria-live": "polite" },
  setup() {
    const { api } = context.use()
    const urls = new Map<File, string>()
    const urlFor = (file: File) => {
      if (!urls.has(file)) urls.set(file, URL.createObjectURL(file))
      return urls.get(file)!
    }
    onBeforeUnmount(() => urls.forEach((url) => URL.revokeObjectURL(url)))
    return () => {
      const files = api.value.acceptedFiles
      for (const [file, url] of urls) {
        if (files.includes(file)) continue
        URL.revokeObjectURL(url)
        urls.delete(file)
      }
      return {
        children: files.map((file) =>
          h("li", { key: `${file.name}-${file.size}`, class: r.item.base }, [
            file.type.startsWith("image/") && h("img", { src: urlFor(file), alt: "", class: "h-10 w-10 rounded object-cover" }),
            h("div", { class: "flex-1 min-w-0" }, [
              h("p", { class: "truncate font-medium" }, file.name),
              h("p", { class: "text-xs text-muted-foreground" }, humanSize(file.size)),
            ]),
            h("button", mergeAttrs(api.value.getItemDeleteTriggerProps({ file }), { "aria-label": `Remove ${file.name}`, class: r.item_delete.base }), "✕"),
          ])),
      }
    }
  },
})
