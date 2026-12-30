<script setup lang="ts">
import { ref } from "vue"
import {
  Combobox, ComboboxContent, ComboboxControl, ComboboxInput, ComboboxLabel,
  ComboboxTrigger,
} from "@wabikit/vue"

const cities = ["Bogotá", "Cali", "Cartagena", "Medellín", "Pereira"]
const found = ref<{ value: string; label: string }[]>([])
const city = ref("")

// Replace this with a request to your server.
async function search(text: string) {
  const matches = cities.filter((name) => name.toLowerCase().includes(text.toLowerCase()))
  found.value = matches.map((name) => ({ value: name, label: name }))
}
</script>

<template>
  <Combobox
    v-model="city"
    :items="found"
    :filter="false"
    placeholder="Type a city"
    class="w-72"
    @search="search"
  >
    <ComboboxLabel>City</ComboboxLabel>
    <ComboboxControl><ComboboxInput /><ComboboxTrigger /></ComboboxControl>
    <ComboboxContent />
  </Combobox>
</template>
