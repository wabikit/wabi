<script setup lang="ts">
import { ref } from "vue"
import { Switch } from "@wabikit/vue"

const alerts = ref(true)
</script>

<template>
  <Switch v-model="alerts" name="alerts">Email alerts</Switch>
</template>
