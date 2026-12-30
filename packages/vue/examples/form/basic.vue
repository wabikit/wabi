<script setup lang="ts">
import { ref } from "vue"
import {
  Button, Form, FormDescription, FormField, FormLabel, FormMessage, Input,
} from "@wabikit/vue"

const email = ref("")
const error = ref("")

function submit() {
  error.value = email.value.includes("@") ? "" : "Write an email address with an @."
}
</script>

<template>
  <Form class="max-w-sm" novalidate @submit.prevent="submit">
    <FormField>
      <FormLabel for="signup-email">Email</FormLabel>
      <Input
        id="signup-email"
        v-model="email"
        name="email"
        type="email"
        :invalid="Boolean(error)"
        aria-describedby="signup-help signup-error"
      />
      <FormDescription id="signup-help">We only write about your account.</FormDescription>
      <FormMessage id="signup-error" :text="error" />
    </FormField>
    <Button type="submit">Create account</Button>
  </Form>
</template>
