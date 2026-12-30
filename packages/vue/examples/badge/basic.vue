<script setup lang="ts">
import { Badge } from "@wabikit/vue"
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge>New</Badge>
    <Badge appearance="secondary">Draft</Badge>
    <Badge appearance="outline">Archived</Badge>
    <Badge appearance="destructive">Overdue</Badge>
  </div>
</template>
