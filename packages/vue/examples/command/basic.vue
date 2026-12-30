<script setup lang="ts">
import { ref } from "vue"
import {
  Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem,
  CommandList, CommandTrigger,
} from "@wabikit/vue"

const last = ref("nothing yet")
</script>

<template>
  <Command>
    <CommandTrigger>Search commands</CommandTrigger>
    <CommandDialog @select="last = $event">
      <CommandInput />
      <CommandEmpty>No results.</CommandEmpty>
      <CommandList>
        <CommandGroup heading="File">
          <CommandItem value="new" shortcut="⌘N">New file</CommandItem>
          <CommandItem value="open" shortcut="⌘O">Open file</CommandItem>
        </CommandGroup>
        <CommandGroup heading="App">
          <CommandItem value="settings">Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  </Command>
  <p class="mt-4 text-sm text-muted-foreground">Last command: {{ last }}</p>
</template>
