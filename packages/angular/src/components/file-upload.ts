import * as fileUpload from "@zag-js/file-upload"
import { ChangeDetectionStrategy, Component, computed, contentChild, DestroyRef, Directive, inject, input, model, numberAttribute, output } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.file_upload
const changeDetection = ChangeDetectionStrategy.OnPush

function humanSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB"]
  let i = 0
  for (; bytes >= 1024 && i < units.length - 1; i++) bytes /= 1024
  return `${bytes.toFixed(bytes < 10 && i > 0 ? 1 : 0)} ${units[i]}`
}

/** Use [(files)] or a form with an array of File. */
@Component({
  selector: "[wabiFileUpload]", changeDetection, imports: [Spread],
  providers: [accessor(() => WabiFileUpload)],
  template: `<input [wabiSpread]="api().getHiddenInputProps()" /><ng-content />`,
})
export class WabiFileUpload extends Control<File[]> {
  readonly id = input<string>()
  readonly files = model<File[]>([])
  /** MIME types or extensions, like the native attribute. */
  readonly accept = input<string | string[]>()
  readonly maxFiles = input(1, { transform: numberAttribute })
  /** Bytes. */
  readonly maxSize = input(undefined, { transform: (value: unknown) => (value == null ? undefined : numberAttribute(value)) })
  readonly rejected = output<fileUpload.FileRejection[]>()

  protected readonly empty = []
  private readonly fieldName = computed(() => {
    const name = this.name()
    return name && this.maxFiles() > 1 && !name.endsWith("[]") ? `${name}[]` : name
  })
  /** @internal */
  readonly api = injectZag(fileUpload.machine, fileUpload.connect, () => ({
    id: this.id(), name: this.fieldName(),
    accept: this.accept() as any, maxFiles: this.maxFiles(), maxFileSize: this.maxSize(), disabled: this.isDisabled(),
    acceptedFiles: this.files(),
    onFileAccept: ({ files }) => this.change(files),
    onFileReject: ({ files }) => { if (files.length > 0) this.rejected.emit(files) },
  })).api
  protected override model() { return this.files }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiFileUploadTrigger]" })
export class WabiFileUploadTrigger extends Part {
  private readonly root = injectRoot(WabiFileUpload, "wabiFileUpload")
  protected override recipe() { return r.trigger }
  protected override attrs() { return this.root.api().getTriggerProps() }
}
/** A button, unless it contains a wabiFileUploadTrigger; clicking anywhere opens the file dialog either way. */
@Directive({ selector: "[wabiFileUploadDropzone]" })
export class WabiFileUploadDropzone extends Part {
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  private readonly root = injectRoot(WabiFileUpload, "wabiFileUpload")
  private readonly trigger = contentChild(WabiFileUploadTrigger)
  protected override recipe() { return r.dropzone }
  protected override attrs() {
    const props = this.root.api().getDropzoneProps()
    return this.trigger()
      ? { ...props, role: "group", tabIndex: null, "aria-label": this.ariaLabel() ?? "File drop area" }
      : { ...props, "aria-label": this.ariaLabel() ?? null }
  }
}
@Component({
  selector: "[wabiFileUploadList]", changeDetection, imports: [Spread],
  host: { "aria-live": "polite" },
  template: `
    @for (item of items(); track item.file) {
      <li [class]="r.item.base">
        @if (item.url) { <img [src]="item.url" alt="" class="h-10 w-10 rounded object-cover" /> }
        <div class="flex-1 min-w-0">
          <p class="truncate font-medium">{{ item.file.name }}</p>
          <p class="text-xs text-muted-foreground">{{ item.size }}</p>
        </div>
        <button [wabiSpread]="removeProps(item.file)" [class]="r.item_delete.base">✕</button>
      </li>
    }
  `,
})
export class WabiFileUploadList extends Part {
  protected readonly r = r
  private readonly root = injectRoot(WabiFileUpload, "wabiFileUpload")
  private readonly urls = new Map<File, string>()
  protected readonly items = computed(() => {
    const files = this.root.api().acceptedFiles
    for (const [file, url] of this.urls) {
      if (files.includes(file)) continue
      URL.revokeObjectURL(url)
      this.urls.delete(file)
    }
    return files.map((file) => ({ file, size: humanSize(file.size), url: file.type.startsWith("image/") ? this.urlFor(file) : undefined }))
  })

  constructor() {
    super()
    inject(DestroyRef).onDestroy(() => this.urls.forEach((url) => URL.revokeObjectURL(url)))
  }
  private urlFor(file: File) {
    if (!this.urls.has(file)) this.urls.set(file, URL.createObjectURL(file))
    return this.urls.get(file)!
  }
  protected removeProps(file: File) { return { ...this.root.api().getItemDeleteTriggerProps({ file }), "aria-label": `Remove ${file.name}` } }
  protected override recipe() { return r.list }
}
