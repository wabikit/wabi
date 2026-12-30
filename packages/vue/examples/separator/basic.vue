<script setup lang="ts">
import { Separator } from "@wabikit/vue"
</script>

<template>
  <div class="max-w-sm text-sm">
    <p>Profile</p>
    <Separator class="my-4" />
    <div class="flex h-5 items-center gap-4">
      <span>Posts</span>
      <Separator orientation="vertical" />
      <span>Drafts</span>
      <Separator orientation="vertical" />
      <span>Archive</span>
    </div>
  </div>
</template>
