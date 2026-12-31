<script setup lang="ts">
import { reactive, ref } from "vue"
import {
  Button, Checkbox, Form, FormDescription, FormField, FormLabel, FormMessage, Input, InputOTP, Label, NumberInput, RadioGroup,
  RadioGroupItem, RatingGroup, RatingGroupControl, RatingGroupLabel, Slider, SliderControl, SliderLabel, SliderRange, SliderThumb,
  SliderTrack, Switch, TagsInput, TagsInputControl, TagsInputInput, TagsInputLabel, Textarea, Toggle, ToggleGroup, ToggleGroupItem,
} from "../../src"

const initial = {
  email: "", terms: false, wifi: false, plan: "free", volume: 30, range: [20, 60], bold: false, align: ["left"],
  amount: 1.5 as number | null, code: "", stars: 2, tags: ["vue"],
}
const model = reactive(structuredClone(initial))
const locale = ref("es-CO")
const weight = ref(12.5)
const discount = ref(0.5)
const submitted = ref("")
const submit = (event: Event) => {
  submitted.value = JSON.stringify([...new FormData(event.target as HTMLFormElement)])
}
</script>

<template>
  <Form @submit.prevent="submit">
    <FormField>
      <FormLabel for="email">Email</FormLabel>
      <Input id="email" v-model="model.email" name="email" type="email" placeholder="you@example.com" />
      <FormDescription>We never share it.</FormDescription>
      <FormMessage :text="model.email === 'bad' ? 'Invalid email' : ''" />
    </FormField>
    <Label for="bio">Bio</Label><Textarea id="bio" name="bio" invalid />
    <Checkbox id="terms" v-model="model.terms" name="terms">Accept terms</Checkbox>
    <Checkbox aria-label="Some" model-value="indeterminate" />
    <Switch v-model="model.wifi" name="wifi">Wi-Fi</Switch>
    <RadioGroup v-model="model.plan" name="plan" aria-label="Plan">
      <RadioGroupItem value="free">Free</RadioGroupItem><RadioGroupItem value="pro">Pro</RadioGroupItem>
    </RadioGroup>
    <Slider v-model="model.volume" name="volume">
      <SliderLabel>Volume</SliderLabel>
      <SliderControl :marks="[0, { value: 50, label: 'Half' }, 100]"><SliderTrack><SliderRange /></SliderTrack><SliderThumb /></SliderControl>
    </Slider>
    <Slider v-model="model.range" name="price">
      <SliderLabel>Price</SliderLabel>
      <SliderControl><SliderTrack><SliderRange /></SliderTrack><SliderThumb :index="0" aria-label="Minimum" /><SliderThumb :index="1" aria-label="Maximum" /></SliderControl>
    </Slider>
    <div class="flex gap-4">
      <Toggle v-model="model.bold">Bold</Toggle>
      <ToggleGroup v-model="model.align" name="align" aria-label="Alignment">
        <ToggleGroupItem value="left">Left</ToggleGroupItem><ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
    </div>
    <NumberInput v-model="model.amount" name="amount" aria-label="Amount" format="currency" :step="0.5" :min="0" />
    <NumberInput v-model="weight" aria-label="Weight" :locale="locale" />
    <Button type="button" appearance="outline" @click="locale = 'en-US'">English</Button>
    <NumberInput v-model="discount" aria-label="Discount" format="percent" :step="0.1" />
    <output data-testid="numbers">{{ weight }} {{ discount }}</output>
    <InputOTP v-model="model.code" name="code" :length="4" />
    <RatingGroup v-model="model.stars" name="stars"><RatingGroupLabel>Stars</RatingGroupLabel><RatingGroupControl /></RatingGroup>
    <TagsInput v-model="model.tags" name="tags">
      <TagsInputLabel>Tags</TagsInputLabel><TagsInputControl><TagsInputInput placeholder="Add a tag" /></TagsInputControl>
    </TagsInput>
    <Button type="submit">Submit</Button>
    <Button type="button" appearance="outline" @click="Object.assign(model, { amount: 7, code: '12' })">Preset</Button>
  </Form>
  <output data-testid="model">{{ JSON.stringify(model) }}</output>
  <output data-testid="submitted">{{ submitted }}</output>
</template>
