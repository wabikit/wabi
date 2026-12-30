<script setup lang="ts">
import { reactive, ref } from "vue"
import {
  Button, Calendar, ColorPicker, ColorPickerArea, ColorPickerChannelInput, ColorPickerChannelSlider, ColorPickerContent, ColorPickerControl,
  ColorPickerLabel, ColorPickerSwatch, ColorPickerSwatchGroup, ColorPickerTrigger, ColorPickerValueSwatch, ColorPickerValueText, Combobox,
  ComboboxContent, ComboboxControl, ComboboxInput, ComboboxLabel, ComboboxTrigger, DatePicker, FileUpload, FileUploadDropzone,
  FileUploadList, FileUploadTrigger,
} from "../../src"

const countries = [
  { value: "co", label: "Colombia" }, { value: "cr", label: "Costa Rica" }, { value: "mx", label: "Mexico" }, { value: "pe", label: "Peru", disabled: true },
]
const model = reactive({ country: "", day: "2026-03-10", trip: ["2026-03-10", "2026-03-12"], color: "#ff0000", files: [] as File[] })
const submitted = ref("")
const submit = (event: Event) => {
  const entries = [...new FormData(event.target as HTMLFormElement)]
  submitted.value = JSON.stringify(entries.map(([key, value]) => [key, value instanceof File ? value.name : value]))
}
</script>

<template>
  <form class="grid gap-8" @submit.prevent="submit">
    <Combobox v-model="model.country" :items="countries" name="country">
      <ComboboxLabel>Country</ComboboxLabel>
      <ComboboxControl><ComboboxInput /><ComboboxTrigger /></ComboboxControl>
      <ComboboxContent />
    </Combobox>
    <DatePicker v-model="model.day" name="day" aria-label="Day" min="2026-03-03" />
    <DatePicker v-model="model.trip" name="trip" aria-label="Trip" selection-mode="range" />
    <Calendar name="inline" default-value="2026-05-05" class="w-fit" />
    <ColorPicker v-model="model.color" name="color">
      <ColorPickerLabel>Color</ColorPickerLabel>
      <ColorPickerControl><ColorPickerTrigger><ColorPickerValueSwatch /><ColorPickerValueText /></ColorPickerTrigger></ColorPickerControl>
      <ColorPickerContent>
        <ColorPickerArea />
        <ColorPickerChannelSlider channel="hue" />
        <ColorPickerChannelInput channel="hex" aria-label="Hex" />
        <ColorPickerSwatchGroup><ColorPickerSwatch v-for="c in ['#ff0000', '#00ff00']" :key="c" :value="c" /></ColorPickerSwatchGroup>
      </ColorPickerContent>
    </ColorPicker>
    <FileUpload v-model="model.files" name="docs" :max-files="3">
      <FileUploadDropzone aria-label="Files">Drop files here <FileUploadTrigger>Choose files</FileUploadTrigger></FileUploadDropzone>
      <FileUploadList />
    </FileUpload>
    <Button type="submit" class="w-fit">Submit</Button>
  </form>
  <output data-testid="model">{{ JSON.stringify({ ...model, files: model.files.map((f) => f.name) }) }}</output>
  <output data-testid="submitted">{{ submitted }}</output>
</template>
