<script setup lang="ts">
import { ref } from "vue"
import {
  Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle,
} from "@wabikit/vue"

const open = ref(false)
</script>

<template>
  <Button appearance="outline" @click="open = true">Open from code</Button>
  <Dialog v-model:open="open">
    <DialogContent>
      <DialogTitle>Opened with v-model:open</DialogTitle>
      <DialogDescription>Set it to false to close the dialog.</DialogDescription>
      <DialogFooter>
        <Button @click="open = false">Close</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
