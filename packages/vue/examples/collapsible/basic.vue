<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@wabikit/vue"
</script>

<template>
  <Collapsible class="max-w-sm">
    <CollapsibleTrigger>Order details</CollapsibleTrigger>
    <CollapsibleContent>Two items, shipped on Monday.</CollapsibleContent>
  </Collapsible>
</template>
