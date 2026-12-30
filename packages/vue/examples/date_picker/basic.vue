<script setup lang="ts">
import { ref } from "vue"
import { DatePicker } from "@wabikit/vue"

const day = ref("")
</script>

<template>
  <DatePicker v-model="day" name="day" aria-label="Day" placeholder="Choose a day" class="w-72" />
</template>
