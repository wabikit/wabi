<script setup lang="ts">
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@wabikit/vue"
</script>

<template>
  <p class="text-sm">
    Written by
    <HoverCard :open-delay="200">
      <HoverCardTrigger class="font-medium underline">Ada Lovelace</HoverCardTrigger>
      <HoverCardContent>Mathematician. Wrote the first published program.</HoverCardContent>
    </HoverCard>
  </p>
</template>
