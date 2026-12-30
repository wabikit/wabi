<script setup lang="ts">
import { ref } from "vue"
import {
  Slider, SliderControl, SliderLabel, SliderRange, SliderThumb, SliderTrack,
} from "@wabikit/vue"

const volume = ref(40)
</script>

<template>
  <Slider v-model="volume" name="volume" class="max-w-sm">
    <SliderLabel>Volume: {{ volume }}</SliderLabel>
    <SliderControl :marks="[0, { value: 50, label: 'Half' }, 100]">
      <SliderTrack><SliderRange /></SliderTrack>
      <SliderThumb />
    </SliderControl>
  </Slider>
</template>
