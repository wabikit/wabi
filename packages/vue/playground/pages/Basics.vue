<script setup lang="ts">
import { ref } from "vue"
import {
  Alert, AlertDescription, AlertTitle, Avatar, AvatarFallback, Badge, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem,
  BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, Card, CardContent, CardDescription, CardFooter,
  CardHeader, CardTitle, DataTable, DataTableCheckbox, DataTableColumnHeader, Pagination, PaginationContent, PaginationEllipsis,
  PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, Progress, Separator, Skeleton, Table, TableBody,
  TableCaption, TableCell, TableHead, TableHeader, TableRow,
} from "../../src"

const people = [{ id: "1", name: "Ada" }, { id: "2", name: "Grace" }, { id: "3", name: "Alan" }]
const selected = ref<string[]>([])
const sorted = ref<"asc" | "desc">()
</script>

<template>
  <Alert><AlertTitle>Heads up</AlertTitle><AlertDescription>Something happened.</AlertDescription></Alert>
  <div class="flex items-center gap-4">
    <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
    <Badge>New</Badge><Badge appearance="secondary">Beta</Badge>
    <Separator orientation="vertical" class="h-6" />
    <Skeleton class="h-6 w-32" />
  </div>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink href="#">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem><BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Vue</BreadcrumbPage></BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
  <Card>
    <CardHeader><CardTitle :level="2">Plan</CardTitle><CardDescription>Your usage</CardDescription></CardHeader>
    <CardContent><Progress :value="30" aria-label="Usage" /></CardContent>
    <CardFooter><Button>Upgrade</Button></CardFooter>
  </Card>
  <Separator :decorative="false" />
  <Pagination>
    <PaginationContent>
      <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
      <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
      <PaginationItem><PaginationLink href="#" active>2</PaginationLink></PaginationItem>
      <PaginationItem><PaginationEllipsis /></PaginationItem>
      <PaginationItem><PaginationNext href="#" /></PaginationItem>
    </PaginationContent>
  </Pagination>
  <DataTable v-model:selected="selected">
    <Table>
      <TableCaption>People</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead><DataTableCheckbox select-all /></TableHead>
          <TableHead><DataTableColumnHeader :sorted="sorted" @click="sorted = sorted === 'asc' ? 'desc' : 'asc'">Name</DataTableColumnHeader></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="p in people" :key="p.id" :data-testid="`row-${p.id}`">
          <TableCell><DataTableCheckbox :value="p.id" :row-label="p.name" /></TableCell><TableCell>{{ p.name }}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </DataTable>
  <output data-testid="selected">{{ selected.join() }}</output>
</template>
