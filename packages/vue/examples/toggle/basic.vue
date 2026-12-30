<script setup lang="ts">
import { ref } from "vue"
import { Toggle } from "@wabikit/vue"

const bold = ref(false)
</script>

<template>
  <Toggle v-model="bold" appearance="outline">Bold</Toggle>
</template>
