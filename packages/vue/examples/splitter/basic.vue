<script setup lang="ts">
import { ref } from "vue"
import { Splitter, SplitterPanel, SplitterResizeTrigger } from "@wabikit/vue"

const sizes = ref([30, 70])
</script>

<template>
  <div class="h-48">
    <Splitter
      v-model:size="sizes"
      :panels="[{ id: 'list', minSize: 20 }, { id: 'detail', minSize: 30 }]"
      class="rounded-md border border-border"
    >
      <SplitterPanel id="list" class="p-4 text-sm">List</SplitterPanel>
      <SplitterResizeTrigger id="list:detail" aria-label="Resize the list" />
      <SplitterPanel id="detail" class="p-4 text-sm">Detail</SplitterPanel>
    </Splitter>
  </div>
</template>
