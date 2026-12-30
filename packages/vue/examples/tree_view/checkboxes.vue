<script setup lang="ts">
import { ref } from "vue"
import { TreeView } from "@wabikit/vue"

const files = [
  { value: "src", label: "src", icon: "folder" as const, children: [
    { value: "main", label: "main.ts", icon: "file" as const },
    { value: "lib", label: "lib", icon: "folder" as const, children: [
      { value: "util", label: "util.ts", icon: "file" as const },
    ] },
  ] },
  { value: "readme", label: "README.md", icon: "file" as const },
]
const checked = ref(["main"])
</script>

<template>
  <TreeView
    v-model:checked="checked"
    :items="files"
    label="Files to export"
    selection-mode="multiple"
    with-checkboxes
    :default-expanded="['src']"
    class="max-w-xs"
  />
</template>
