<script setup lang="ts">
import { ref } from "vue"
import { Label, Textarea } from "@wabikit/vue"

const bio = ref("")
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="bio">Bio</Label>
    <Textarea id="bio" v-model="bio" placeholder="A few words about you" />
  </div>
</template>
