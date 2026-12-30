<script setup lang="ts">
import { ref } from "vue"
import {
  Button, Dialog, DialogAction, DialogCancel, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger, Select, SelectContent, SelectItem, SelectLabel,
  SelectTrigger, SelectValue,
} from "../../src"

const appearances = ["primary", "secondary", "destructive", "outline", "ghost", "link"] as const
const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana", disabled: true },
  { value: "cherry", label: "Cherry" },
]
const alertOpen = ref(false)
const fruit = ref("")
const submitted = ref("")
const submit = (event: Event) => {
  submitted.value = JSON.stringify([...new FormData(event.target as HTMLFormElement)])
}
</script>

<template>
  <div class="grid gap-10">
    <section class="flex flex-wrap gap-2">
      <Button v-for="a in appearances" :key="a" :appearance="a">{{ a }}</Button>
      <Button disabled>disabled</Button>
    </section>

    <section class="flex gap-4">
      <Dialog>
        <DialogTrigger class="h-10 rounded-md border px-4 text-sm">Open dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Change your name.</DialogDescription>
          </DialogHeader>
          <input aria-label="Name" class="h-10 rounded-md border px-3" />
          <DialogFooter><DialogCancel>Cancel</DialogCancel><DialogAction>Save</DialogAction></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog v-model:open="alertOpen" v-slot="{ close }">
        <DialogTrigger class="h-10 rounded-md border px-4 text-sm">Delete account</DialogTrigger>
        <DialogContent alert>
          <DialogHeader>
            <DialogTitle>Delete account</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogCancel>Keep it</DialogCancel>
            <DialogAction appearance="destructive" @click="close">Delete</DialogAction>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <output data-testid="alert-open">{{ alertOpen }}</output>
    </section>

    <form class="flex items-center gap-4" @submit.prevent="submit">
      <Select v-model="fruit" :items="fruits" name="fruit" placeholder="Pick a fruit" class="w-56">
        <SelectTrigger aria-label="Fruit"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem v-for="f in fruits" :key="f.value" :value="f.value" />
        </SelectContent>
      </Select>
      <Button type="submit">Submit</Button>
      <Button type="button" appearance="ghost" @click="fruit = 'apple'">Set apple</Button>
      <output data-testid="submitted">{{ submitted }}</output>
    </form>
  </div>
</template>
