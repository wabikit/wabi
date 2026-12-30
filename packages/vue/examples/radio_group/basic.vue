<script setup lang="ts">
import { ref } from "vue"
import { RadioGroup, RadioGroupItem } from "@wabikit/vue"

const plan = ref("free")
</script>

<template>
  <RadioGroup v-model="plan" name="plan" aria-label="Plan">
    <RadioGroupItem value="free">Free</RadioGroupItem>
    <RadioGroupItem value="pro">Pro</RadioGroupItem>
    <RadioGroupItem value="team" disabled>Team</RadioGroupItem>
  </RadioGroup>
</template>
