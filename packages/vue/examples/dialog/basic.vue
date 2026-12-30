<script setup lang="ts">
import {
  Button, Dialog, DialogAction, DialogCancel, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input,
} from "@wabikit/vue"
</script>

<template>
  <Dialog v-slot="{ close }">
    <DialogTrigger :as="Button">Edit profile</DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Other people see this name.</DialogDescription>
      </DialogHeader>
      <Input aria-label="Name" model-value="Ada Lovelace" />
      <DialogFooter>
        <DialogCancel>Cancel</DialogCancel>
        <DialogAction @click="close">Save</DialogAction>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
