<script setup lang="ts">
import { ref } from "vue"
import {
  Combobox, ComboboxContent, ComboboxControl, ComboboxInput, ComboboxLabel,
  ComboboxTrigger,
} from "@wabikit/vue"

const countries = [
  { value: "co", label: "Colombia" },
  { value: "cr", label: "Costa Rica" },
  { value: "mx", label: "Mexico" },
  { value: "pe", label: "Peru" },
]
const country = ref("")
</script>

<template>
  <Combobox v-model="country" :items="countries" name="country" class="w-72">
    <ComboboxLabel>Country</ComboboxLabel>
    <ComboboxControl><ComboboxInput /><ComboboxTrigger /></ComboboxControl>
    <ComboboxContent />
  </Combobox>
</template>
