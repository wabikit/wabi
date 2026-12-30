<script setup lang="ts">
import {
  Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter,
  DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@wabikit/vue"
</script>

<template>
  <Drawer>
    <DrawerTrigger :as="Button" appearance="outline">Open filters</DrawerTrigger>
    <DrawerContent side="right">
      <DrawerHeader>
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerDescription>Narrow down the list.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <DrawerClose>Done</DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
</template>
