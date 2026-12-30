<script setup lang="ts">
import { ref } from "vue"
import { Checkbox } from "@wabikit/vue"

const terms = ref(false)
</script>

<template>
  <Checkbox v-model="terms" name="terms">Accept the terms</Checkbox>
</template>
