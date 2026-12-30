<script setup lang="ts">
import { ref } from "vue"
import { FileUpload, FileUploadDropzone, FileUploadList, FileUploadTrigger } from "@wabikit/vue"

const files = ref<File[]>([])
</script>

<template>
  <FileUpload v-model="files" name="documents" :max-files="3" class="max-w-md">
    <FileUploadDropzone aria-label="Documents">
      Drop up to 3 files here
      <FileUploadTrigger>Choose files</FileUploadTrigger>
    </FileUploadDropzone>
    <FileUploadList />
  </FileUpload>
</template>
