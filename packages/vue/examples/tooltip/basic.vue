<script setup lang="ts">
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@wabikit/vue"
</script>

<template>
  <Tooltip :open-delay="200">
    <TooltipTrigger :as="Button" appearance="outline">Export</TooltipTrigger>
    <TooltipContent>Downloads a CSV file</TooltipContent>
  </Tooltip>
</template>
