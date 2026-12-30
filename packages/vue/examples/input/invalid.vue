<script setup lang="ts">
import { ref } from "vue"
import { Input } from "@wabikit/vue"

const email = ref("ada@")
</script>

<template>
  <Input
    v-model="email"
    class="max-w-sm"
    aria-label="Email"
    :invalid="!/.+@.+/.test(email)"
  />
</template>
