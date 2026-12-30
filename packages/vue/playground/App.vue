<script setup lang="ts">
import { computed } from "vue"
import { Button } from "../src"
import { pages, type PageName } from "./pages"

const props = defineProps<{ page: PageName }>()
const current = computed(() => pages[props.page])
const toggle = (key: "mode" | "theme", on: string, off: string) => {
  const { dataset } = document.documentElement
  dataset[key] = dataset[key] === on ? off : on
}
</script>

<template>
  <component :is="current" v-if="page === 'sidebar'" />
  <main v-else class="mx-auto grid max-w-3xl gap-10 p-10">
    <header class="flex flex-wrap items-center gap-2">
      <h1 class="mr-auto text-2xl font-semibold">Wabi for Vue</h1>
      <a v-for="(_, name) in pages" :key="name" :href="`/?page=${name}`" class="text-sm underline">{{ name }}</a>
      <Button appearance="outline" size="sm" @click="toggle('mode', 'dark', 'light')">Dark</Button>
      <Button appearance="outline" size="sm" @click="toggle('theme', 'rose', 'default')">Rose</Button>
    </header>
    <component :is="current" />
  </main>
</template>
