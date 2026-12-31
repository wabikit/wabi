<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from "@wabikit/vue"
</script>

<template>
  <div class="grid max-w-lg gap-4">
    <Alert>
      <AlertTitle as="h3">Update available</AlertTitle>
      <AlertDescription>Restart the app to use the new version.</AlertDescription>
    </Alert>
    <Alert appearance="destructive">
      <AlertTitle as="h3">Payment failed</AlertTitle>
      <AlertDescription>Your card was declined. Try another one.</AlertDescription>
    </Alert>
  </div>
</template>
