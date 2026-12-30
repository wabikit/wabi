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
const selected = ref<string[]>([])
</script>

<template>
  <TreeView v-model:selected="selected" :items="files" label="Files" :default-expanded="['src']" class="max-w-xs" />
</template>
