<script setup lang="ts">
import {
  Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from "@wabikit/vue"
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle>Team plan</CardTitle>
      <CardDescription>Billed every month.</CardDescription>
    </CardHeader>
    <CardContent>Five people can edit at the same time.</CardContent>
    <CardFooter>
      <Button>Change plan</Button>
    </CardFooter>
  </Card>
</template>
