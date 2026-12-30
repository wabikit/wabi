<script setup lang="ts">
import { ref } from "vue"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@wabikit/vue"

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry", disabled: true },
]
const fruit = ref("")
</script>

<template>
  <Select v-model="fruit" :items="fruits" name="fruit" placeholder="Choose a fruit" class="w-72">
    <SelectTrigger aria-label="Fruit"><SelectValue /></SelectTrigger>
    <SelectContent>
      <SelectItem v-for="item in fruits" :key="item.value" :value="item.value" />
    </SelectContent>
  </Select>
</template>
