use leptos::prelude::*;
use wabikit_leptos::*;

use crate::entries;

#[component]
pub fn Pickers() -> impl IntoView {
    let countries = vec![
        SelectOption::new("co", "Colombia"),
        SelectOption::new("cr", "Costa Rica"),
        SelectOption::new("mx", "Mexico"),
        SelectOption::new("pe", "Peru").disabled(),
    ];
    let country = RwSignal::new(String::new());
    let day = RwSignal::new("2026-03-10".to_string());
    let trip = RwSignal::new(vec!["2026-03-10".to_string(), "2026-03-12".to_string()]);
    let color = RwSignal::new("#ff0000".to_string());
    let files = RwSignal::new(Vec::<web_sys::File>::new());
    let submitted = RwSignal::new(String::new());
    let model = move || {
        let files = files.get().iter().map(web_sys::File::name).collect::<Vec<_>>();
        format!(
            r#"{{"country":{:?},"day":{:?},"trip":{:?},"color":{:?},"files":{files:?}}}"#,
            country.get(),
            day.get(),
            trip.get(),
            color.get()
        )
    };
    view! {
        <form
            class="grid gap-8"
            on:submit=move |event| {
                event.prevent_default();
                submitted.set(entries(&event));
            }
        >
            <Combobox value=country items=countries name="country">
                <ComboboxLabel>"Country"</ComboboxLabel>
                <ComboboxControl>
                    <ComboboxInput />
                    <ComboboxTrigger />
                </ComboboxControl>
                <ComboboxContent />
            </Combobox>
            <DatePicker value=day name="day" aria_label="Day" min="2026-03-03" />
            <DatePicker value=trip name="trip" aria_label="Trip" selection_mode=SelectionMode::Range />
            <Calendar name="inline" value="2026-05-05" class="w-fit" />
            <ColorPicker value=color name="color">
                <ColorPickerLabel>"Color"</ColorPickerLabel>
                <ColorPickerControl>
                    <ColorPickerTrigger>
                        <ColorPickerValueSwatch />
                        <ColorPickerValueText />
                    </ColorPickerTrigger>
                </ColorPickerControl>
                <ColorPickerContent>
                    <ColorPickerArea />
                    <ColorPickerChannelSlider channel=ColorChannel::Hue />
                    <ColorPickerChannelInput attr:aria-label="Hex" />
                    <ColorPickerSwatchGroup>
                        <ColorPickerSwatch value="#ff0000" />
                        <ColorPickerSwatch value="#00ff00" />
                    </ColorPickerSwatchGroup>
                </ColorPickerContent>
            </ColorPicker>
            <FileUpload files name="docs" max_files=3>
                <FileUploadDropzone aria_label="Files">
                    "Drop files here " <FileUploadTrigger>"Choose files"</FileUploadTrigger>
                </FileUploadDropzone>
                <FileUploadList />
            </FileUpload>
            <Button class="w-fit">"Submit"</Button>
        </form>
        <output data-testid="model">{model}</output>
        <output data-testid="submitted">{submitted}</output>
    }
}
