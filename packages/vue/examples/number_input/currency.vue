<script setup lang="ts">
import { ref } from "vue"
import { NumberInput } from "@wabikit/vue"

const price = ref<number | null>(12.5)
</script>

<template>
  <NumberInput
    v-model="price"
    name="price"
    aria-label="Price"
    format="currency"
    currency="USD"
    :step="0.5"
    :min="0"
    class="w-40"
  />
</template>
