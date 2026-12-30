<script setup lang="ts">
import { ref } from "vue"
import {
  Carousel, CarouselControl, CarouselIndicator, CarouselIndicatorGroup, CarouselItem,
  CarouselItemGroup, CarouselNextTrigger, CarouselPrevTrigger,
} from "@wabikit/vue"

const page = ref(0)
</script>

<template>
  <Carousel v-model:page="page" :slide-count="3" aria-label="Photos" class="max-w-md">
    <CarouselItemGroup>
      <CarouselItem v-for="slide in 3" :key="slide" :index="slide - 1">
        <div class="grid h-40 place-items-center rounded-md bg-muted">Slide {{ slide }}</div>
      </CarouselItem>
    </CarouselItemGroup>
    <CarouselControl>
      <CarouselPrevTrigger />
      <CarouselIndicatorGroup>
        <CarouselIndicator v-for="slide in 3" :key="slide" :index="slide - 1" />
      </CarouselIndicatorGroup>
      <CarouselNextTrigger />
    </CarouselControl>
  </Carousel>
</template>
