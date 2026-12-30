<script setup lang="ts">
import { ref } from "vue"
import {
  Slider, SliderControl, SliderLabel, SliderRange, SliderThumb, SliderTrack,
} from "@wabikit/vue"

const price = ref([20, 80])
</script>

<template>
  <Slider v-model="price" name="price" class="max-w-sm">
    <SliderLabel>Price: {{ price[0] }} to {{ price[1] }}</SliderLabel>
    <SliderControl>
      <SliderTrack><SliderRange /></SliderTrack>
      <SliderThumb :index="0" aria-label="Lowest price" />
      <SliderThumb :index="1" aria-label="Highest price" />
    </SliderControl>
  </Slider>
</template>
