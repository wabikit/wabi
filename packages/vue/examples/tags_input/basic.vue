<script setup lang="ts">
import { ref } from "vue"
import { TagsInput, TagsInputControl, TagsInputInput, TagsInputLabel } from "@wabikit/vue"

const tags = ref(["vue", "rails"])
</script>

<template>
  <TagsInput v-model="tags" name="tags" :max="5" class="max-w-md">
    <TagsInputLabel>Tags</TagsInputLabel>
    <TagsInputControl><TagsInputInput placeholder="Add a tag" /></TagsInputControl>
  </TagsInput>
</template>
