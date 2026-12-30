<script setup lang="ts">
import { ref } from "vue"
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent,
  DropdownMenuSubTrigger, DropdownMenuTrigger,
} from "@wabikit/vue"

const last = ref("nothing yet")
</script>

<template>
  <DropdownMenu @select="last = $event">
    <DropdownMenuTrigger :as="Button" appearance="outline">Actions</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuLabel>File</DropdownMenuLabel>
      <DropdownMenuItem value="edit">Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut></DropdownMenuItem>
      <DropdownMenuItem value="duplicate">Duplicate</DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem value="email">Email</DropdownMenuItem>
          <DropdownMenuItem value="link">Copy link</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSeparator />
      <DropdownMenuItem value="delete" disabled>Delete</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
  <p class="mt-4 text-sm text-muted-foreground">Last action: {{ last }}</p>
</template>
