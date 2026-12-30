<script setup lang="ts">
import { ref } from "vue"
import { NumberInput } from "@wabikit/vue"

const seats = ref<number | null>(4)
</script>

<template>
  <NumberInput v-model="seats" name="seats" aria-label="Seats" :min="1" :max="20" class="w-40" />
</template>
