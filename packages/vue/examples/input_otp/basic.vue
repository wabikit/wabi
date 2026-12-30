<script setup lang="ts">
import { ref } from "vue"
import { InputOTP } from "@wabikit/vue"

const code = ref("")
</script>

<template>
  <InputOTP v-model="code" name="code" :length="6" aria-label="Verification code" />
</template>
