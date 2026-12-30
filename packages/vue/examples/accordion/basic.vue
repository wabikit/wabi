<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@wabikit/vue"
</script>

<template>
  <Accordion :default-value="['shipping']" class="max-w-md">
    <AccordionItem value="shipping">
      <AccordionTrigger value="shipping">How long does shipping take?</AccordionTrigger>
      <AccordionContent value="shipping">Three to five working days.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger value="returns">Can I return an order?</AccordionTrigger>
      <AccordionContent value="returns">Yes, within 30 days.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
