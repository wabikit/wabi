<script setup lang="ts">
import { ref } from "vue"
import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink,
  PaginationNext, PaginationPrevious,
} from "@wabikit/vue"

const page = ref(2)
</script>

<template>
  <Pagination>
    <PaginationContent>
      <PaginationItem><PaginationPrevious href="#" @click.prevent="page = Math.max(1, page - 1)" /></PaginationItem>
      <PaginationItem v-for="number in 3" :key="number">
        <PaginationLink href="#" :active="number === page" @click.prevent="page = number">{{ number }}</PaginationLink>
      </PaginationItem>
      <PaginationItem><PaginationEllipsis /></PaginationItem>
      <PaginationItem><PaginationNext href="#" @click.prevent="page = Math.min(3, page + 1)" /></PaginationItem>
    </PaginationContent>
  </Pagination>
</template>
