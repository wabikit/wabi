<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@wabikit/vue"
</script>

<template>
  <div class="flex gap-3">
    <Avatar>
      <AvatarImage src="/avatar-sample.svg" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
  </div>
</template>
