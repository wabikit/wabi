<script setup lang="ts">
import { ref } from "vue"
import { Calendar } from "@wabikit/vue"

const day = ref("2026-06-15")
</script>

<template>
  <Calendar v-model="day" name="day" class="w-fit" />
</template>
