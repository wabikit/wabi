<script setup lang="ts">
import { ref } from "vue"
import {
  Button, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@wabikit/vue"

const grid = ref(true)
const order = ref("name")
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger :as="Button" appearance="outline">View</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuCheckboxItem v-model:checked="grid" value="grid">Show grid</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup v-model="order" aria-label="Order">
        <DropdownMenuRadioItem value="name">By name</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="date">By date</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
