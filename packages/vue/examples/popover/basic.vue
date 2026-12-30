<script setup lang="ts">
import {
  Button, Input, Label, Popover, PopoverClose, PopoverContent, PopoverTrigger,
} from "@wabikit/vue"
</script>

<template>
  <Popover>
    <PopoverTrigger :as="Button" appearance="outline">Rename</PopoverTrigger>
    <PopoverContent aria-label="Rename file" class="grid gap-3">
      <Label for="file-name">File name</Label>
      <Input id="file-name" model-value="report.pdf" />
      <PopoverClose>Save</PopoverClose>
    </PopoverContent>
  </Popover>
</template>
