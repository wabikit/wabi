<script setup lang="ts">
import { ref } from "vue"
import {
  DataTable, DataTableCheckbox, DataTableColumnHeader, Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from "@wabikit/vue"

const people = ref([
  { id: "1", name: "Ada", role: "Admin" },
  { id: "2", name: "Grace", role: "Editor" },
  { id: "3", name: "Alan", role: "Editor" },
])
const selected = ref<string[]>([])
const sorted = ref<"asc" | "desc">()

function sort() {
  sorted.value = sorted.value === "asc" ? "desc" : "asc"
  const direction = sorted.value === "asc" ? 1 : -1
  people.value.sort((a, b) => direction * a.name.localeCompare(b.name))
}
</script>

<template>
  <DataTable v-model:selected="selected">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead class="w-10"><DataTableCheckbox select-all /></TableHead>
          <TableHead :aria-sort="sorted && `${sorted}ending`">
            <DataTableColumnHeader :sorted="sorted" @click="sort">Name</DataTableColumnHeader>
          </TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="person in people" :key="person.id">
          <TableCell><DataTableCheckbox :value="person.id" :row-label="person.name" /></TableCell>
          <TableCell>{{ person.name }}</TableCell>
          <TableCell>{{ person.role }}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </DataTable>
  <p class="mt-4 text-sm text-muted-foreground">{{ selected.length }} selected</p>
</template>
