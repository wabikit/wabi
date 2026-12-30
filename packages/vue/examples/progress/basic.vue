<script setup lang="ts">
import { ref } from "vue"
import { Button, Progress } from "@wabikit/vue"

const done = ref(30)
</script>

<template>
  <div class="grid max-w-sm gap-4">
    <Progress :value="done" aria-label="Upload" />
    <Button appearance="outline" class="w-fit" @click="done = (done + 10) % 110">Add 10%</Button>
  </div>
</template>
