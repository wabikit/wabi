<script setup lang="ts">
import { ref } from "vue"
import { DatePicker } from "@wabikit/vue"

const stay = ref<string[]>([])
</script>

<template>
  <DatePicker v-model="stay" name="stay" aria-label="Stay" selection-mode="range" placeholder="Arrival to departure" class="w-72" />
</template>
