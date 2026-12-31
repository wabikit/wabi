use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let color = RwSignal::new("#0ea5e9".to_string());

    view! {
        <ColorPicker value=color name="color">
            <ColorPickerLabel>"Accent color"</ColorPickerLabel>
            <ColorPickerControl>
                <ColorPickerTrigger>
                    <ColorPickerValueSwatch />
                    <ColorPickerValueText />
                </ColorPickerTrigger>
            </ColorPickerControl>
            <ColorPickerContent>
                <ColorPickerArea />
                <ColorPickerChannelSlider channel=ColorChannel::Hue />
                <ColorPickerChannelInput channel=ColorChannel::Hex attr:aria-label="Hex" />
                <ColorPickerSwatchGroup>
                    <ColorPickerSwatch value="#0ea5e9" />
                    <ColorPickerSwatch value="#f97316" />
                    <ColorPickerSwatch value="#22c55e" />
                </ColorPickerSwatchGroup>
            </ColorPickerContent>
        </ColorPicker>
    }
}
