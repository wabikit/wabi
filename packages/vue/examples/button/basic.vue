<script setup lang="ts">
import { Button } from "@wabikit/vue"
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <Button>Primary</Button>
    <Button appearance="secondary">Secondary</Button>
    <Button appearance="outline">Outline</Button>
    <Button appearance="ghost">Ghost</Button>
    <Button appearance="destructive">Destructive</Button>
    <Button appearance="link">Link</Button>
  </div>
</template>
