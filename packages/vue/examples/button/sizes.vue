<script setup lang="ts">
import { Button } from "@wabikit/vue"
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <Button size="sm">Small</Button>
    <Button>Medium</Button>
    <Button size="lg">Large</Button>
    <Button size="icon" aria-label="Add">+</Button>
    <Button disabled>Disabled</Button>
  </div>
</template>
