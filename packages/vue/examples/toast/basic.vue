<script setup lang="ts">
import { Button, Toaster, toast } from "@wabikit/vue"
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <Button @click="toast({ title: 'Changes saved' })">Save</Button>
    <Button
      appearance="outline"
      @click="toast({ title: 'Invite sent', description: 'Grace has 7 days to accept.', appearance: 'success' })"
    >
      Invite
    </Button>
  </div>

  <!-- Once per app, for example in App.vue -->
  <Toaster placement="bottom_right" />
</template>
