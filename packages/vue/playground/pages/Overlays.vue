<script setup lang="ts">
import { ref } from "vue"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger, Button, Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
  CommandTrigger, ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger, Drawer, DrawerClose, DrawerContent,
  DrawerDescription, DrawerTitle, DrawerTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub,
  DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, HoverCard, HoverCardContent, HoverCardTrigger, Popover,
  PopoverClose, PopoverContent, PopoverTrigger, toast, Toaster, Tooltip, TooltipContent, TooltipTrigger,
} from "../../src"

const log = ref<string[]>([])
const grid = ref(false)
const theme = ref("light")
</script>

<template>
  <div class="flex flex-wrap items-start gap-4">
    <AlertDialog>
      <AlertDialogTrigger :as="Button" appearance="destructive">Delete</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>No way back.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Continue</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    <Drawer>
      <DrawerTrigger :as="Button" appearance="outline">Open drawer</DrawerTrigger>
      <DrawerContent side="left"><DrawerTitle>Filters</DrawerTitle><DrawerDescription>Narrow it down.</DrawerDescription><DrawerClose>×</DrawerClose></DrawerContent>
    </Drawer>
    <Tooltip :open-delay="0"><TooltipTrigger :as="Button" appearance="outline">Hint</TooltipTrigger><TooltipContent>Helpful text</TooltipContent></Tooltip>
    <Popover>
      <PopoverTrigger :as="Button" appearance="outline">Open popover</PopoverTrigger>
      <PopoverContent aria-label="Settings">Popover body <PopoverClose>Done</PopoverClose></PopoverContent>
    </Popover>
    <HoverCard :open-delay="0"><HoverCardTrigger>@wabi</HoverCardTrigger><HoverCardContent>Profile card</HoverCardContent></HoverCard>
    <DropdownMenu @select="log.push($event)">
      <DropdownMenuTrigger :as="Button" appearance="outline">Open menu</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem value="edit" @select="log.push('item:edit')">Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem value="nope" disabled>Disabled</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem v-model:checked="grid" value="grid">Show grid</DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup v-model="theme" aria-label="Theme">
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem><DropdownMenuRadioItem value="dark">Dark mode</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent><DropdownMenuItem value="mail" @select="log.push('item:mail')">Email</DropdownMenuItem></DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
    <ContextMenu @select="log.push($event)">
      <ContextMenuTrigger class="rounded-md border border-dashed p-4 text-sm">Right click me</ContextMenuTrigger>
      <ContextMenuContent><ContextMenuItem value="copy">Copy</ContextMenuItem></ContextMenuContent>
    </ContextMenu>
    <Command>
      <CommandTrigger>Search commands</CommandTrigger>
      <CommandDialog @select="log.push($event)">
        <CommandInput />
        <CommandEmpty>No results.</CommandEmpty>
        <CommandList>
          <CommandGroup heading="Files">
            <CommandItem value="new" shortcut="⌘N" @select="log.push('item:new')">New file</CommandItem><CommandItem value="open">Open file</CommandItem>
          </CommandGroup>
          <CommandGroup heading="App"><CommandItem value="quit">Quit</CommandItem></CommandGroup>
        </CommandList>
      </CommandDialog>
    </Command>
    <Button @click="toast({ title: 'Saved', description: 'All good', duration: 800 })">Short toast</Button>
    <Button appearance="outline" @click="toast({ title: 'Sticky', appearance: 'success', duration: 0 })">Sticky toast</Button>
  </div>
  <output data-testid="log">{{ log.join() }}</output>
  <output data-testid="menu-state">{{ grid }} {{ theme }}</output>
  <Toaster placement="bottom_right" />
</template>
