<script setup lang="ts">
import { ref } from "vue"
import {
  ColorPicker, ColorPickerArea, ColorPickerChannelInput, ColorPickerChannelSlider,
  ColorPickerContent, ColorPickerControl, ColorPickerLabel, ColorPickerSwatch,
  ColorPickerSwatchGroup, ColorPickerTrigger, ColorPickerValueSwatch, ColorPickerValueText,
} from "@wabikit/vue"

const color = ref("#0ea5e9")
</script>

<template>
  <ColorPicker v-model="color" name="color">
    <ColorPickerLabel>Accent color</ColorPickerLabel>
    <ColorPickerControl>
      <ColorPickerTrigger><ColorPickerValueSwatch /><ColorPickerValueText /></ColorPickerTrigger>
    </ColorPickerControl>
    <ColorPickerContent>
      <ColorPickerArea />
      <ColorPickerChannelSlider channel="hue" />
      <ColorPickerChannelInput channel="hex" aria-label="Hex" />
      <ColorPickerSwatchGroup>
        <ColorPickerSwatch v-for="value in ['#0ea5e9', '#f97316', '#22c55e']" :key="value" :value="value" />
      </ColorPickerSwatchGroup>
    </ColorPickerContent>
  </ColorPicker>
</template>
