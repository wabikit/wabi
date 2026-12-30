<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@wabikit/vue"
</script>

<template>
  <div class="grid gap-8">
    <Tabs v-for="variant in (['pill', 'underline'] as const)" :key="variant" :variant="variant" default-value="day">
      <TabsList :aria-label="`Period, ${variant}`">
        <TabsTrigger value="day">Day</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
      <TabsContent value="day">Today</TabsContent>
      <TabsContent value="week">This week</TabsContent>
      <TabsContent value="month">This month</TabsContent>
    </Tabs>
  </div>
</template>
