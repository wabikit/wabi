<script setup lang="ts">
import { ref } from "vue"
import {
  Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox, Input,
  Label,
} from "@wabikit/vue"

const email = ref("")
const canEdit = ref(true)
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle :level="2">Invite a teammate</CardTitle>
      <CardDescription>They get a link by email.</CardDescription>
    </CardHeader>
    <CardContent class="grid gap-3">
      <Label for="email">Email</Label>
      <Input id="email" v-model="email" type="email" />
      <Checkbox v-model="canEdit" name="edit">Can edit</Checkbox>
    </CardContent>
    <CardFooter>
      <Button>Send invite</Button>
    </CardFooter>
  </Card>
</template>
