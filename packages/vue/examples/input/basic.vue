<script setup lang="ts">
import { ref } from "vue"
import { Input, Label } from "@wabikit/vue"

const email = ref("")
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="email">Email</Label>
    <Input id="email" v-model="email" type="email" placeholder="you@example.com" />
  </div>
</template>
