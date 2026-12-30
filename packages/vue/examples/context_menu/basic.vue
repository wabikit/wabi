<script setup lang="ts">
import {
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator,
  ContextMenuShortcut, ContextMenuTrigger,
} from "@wabikit/vue"
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger class="grid h-32 max-w-sm place-items-center rounded-md border border-dashed text-sm">
      Right-click here
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem value="copy">Copy <ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem>
      <ContextMenuItem value="paste">Paste</ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem value="rename">Rename</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
