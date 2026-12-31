import { Component, signal } from "@angular/core"
import {
  WabiFileUpload, WabiFileUploadDropzone, WabiFileUploadList, WabiFileUploadTrigger,
} from "@wabikit/angular"

@Component({
  selector: "file-upload-example",
  imports: [WabiFileUpload, WabiFileUploadDropzone, WabiFileUploadList, WabiFileUploadTrigger],
  template: `
    <div wabiFileUpload [(files)]="files" name="documents" [maxFiles]="3" class="max-w-md">
      <div wabiFileUploadDropzone aria-label="Documents">
        Drop up to 3 files here
        <button wabiFileUploadTrigger>Choose files</button>
      </div>
      <ul wabiFileUploadList></ul>
    </div>
  `,
})
export default class FileUploadExample {
  readonly files = signal<File[]>([])
}
