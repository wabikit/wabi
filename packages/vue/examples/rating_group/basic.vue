<script setup lang="ts">
import { ref } from "vue"
import { RatingGroup, RatingGroupControl, RatingGroupLabel } from "@wabikit/vue"

const stars = ref(3.5)
</script>

<template>
  <RatingGroup v-model="stars" name="stars" allow-half>
    <RatingGroupLabel>Your rating: {{ stars }}</RatingGroupLabel>
    <RatingGroupControl />
  </RatingGroup>
</template>
