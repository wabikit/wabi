<script setup lang="ts">
import { ref } from "vue"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@wabikit/vue"

const tab = ref("account")
</script>

<template>
  <Tabs v-model="tab" class="max-w-md">
    <TabsList aria-label="Settings">
      <TabsTrigger value="account">Account</TabsTrigger>
      <TabsTrigger value="password">Password</TabsTrigger>
    </TabsList>
    <TabsContent value="account">Change your name and email.</TabsContent>
    <TabsContent value="password">Choose a new password.</TabsContent>
  </Tabs>
</template>
