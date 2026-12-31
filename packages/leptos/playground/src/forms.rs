use leptos::prelude::*;
use wabikit_leptos::*;

use crate::entries;

#[component]
pub fn Forms() -> impl IntoView {
    let email = RwSignal::new(String::new());
    let terms = RwSignal::new(false);
    let wifi = RwSignal::new(false);
    let plan = RwSignal::new("free".to_string());
    let volume = RwSignal::new(30.0);
    let range = RwSignal::new(vec![20.0, 60.0]);
    let bold = RwSignal::new(false);
    let align = RwSignal::new(vec!["left".to_string()]);
    let locale = RwSignal::new("es-CO".to_string());
    let amount = RwSignal::new(Some(1.5));
    let code = RwSignal::new(String::new());
    let stars = RwSignal::new(2.0);
    let tags = RwSignal::new(vec!["vue".to_string()]);
    let submitted = RwSignal::new(String::new());
    let number = move || amount.get().map_or("null".into(), |amount: f64| amount.to_string());
    let model = move || {
        format!(
            r#"{{"email":{:?},"terms":{},"wifi":{},"plan":{:?},"volume":{},"range":{:?},"bold":{},"align":{:?},"amount":{},"code":{:?},"stars":{},"tags":{:?}}}"#,
            email.get(),
            terms.get(),
            wifi.get(),
            plan.get(),
            volume.get(),
            range.get(),
            bold.get(),
            align.get(),
            number(),
            code.get(),
            stars.get(),
            tags.get(),
        )
    };
    view! {
        <Form on:submit=move |event| {
            event.prevent_default();
            submitted.set(entries(&event));
        }>
            <FormField>
                <FormLabel r#for="email">"Email"</FormLabel>
                <Input value=email attr:id="email" attr:name="email" attr:r#type="email" attr:placeholder="you@example.com" />
                <FormDescription>"We never share it."</FormDescription>
                <FormMessage text=Signal::derive(move || if email.get() == "bad" { "Invalid email".to_string() } else { String::new() }) />
            </FormField>
            <Label r#for="bio">"Bio"</Label>
            <Textarea invalid=true attr:id="bio" attr:name="bio" />
            <Checkbox id="terms" checked=terms name="terms">"Accept terms"</Checkbox>
            <Checkbox aria_label="Some" indeterminate=true />
            <Switch checked=wifi name="wifi">"Wi-Fi"</Switch>
            <RadioGroup value=plan name="plan" attr:aria-label="Plan">
                <RadioGroupItem value="free">"Free"</RadioGroupItem>
                <RadioGroupItem value="pro">"Pro"</RadioGroupItem>
            </RadioGroup>
            <Slider value=volume name="volume">
                <SliderLabel>"Volume"</SliderLabel>
                <SliderControl marks=vec![0.0.into(), SliderMark::new(50.0, "Half"), 100.0.into()]>
                    <SliderTrack>
                        <SliderRange />
                    </SliderTrack>
                    <SliderThumb />
                </SliderControl>
            </Slider>
            <Slider value=range name="price">
                <SliderLabel>"Price"</SliderLabel>
                <SliderControl>
                    <SliderTrack>
                        <SliderRange />
                    </SliderTrack>
                    <SliderThumb index=0 aria_label="Minimum" />
                    <SliderThumb index=1 aria_label="Maximum" />
                </SliderControl>
            </Slider>
            <div class="flex gap-4">
                <Toggle pressed=bold>"Bold"</Toggle>
                <ToggleGroup value=align name="align" attr:aria-label="Alignment">
                    <ToggleGroupItem value="left">"Left"</ToggleGroupItem>
                    <ToggleGroupItem value="right">"Right"</ToggleGroupItem>
                </ToggleGroup>
            </div>
            <NumberInput value=amount name="amount" aria_label="Amount" format=NumberFormat::Currency step=0.5 min=0.0 />
            <NumberInput value=12.5 name="weight" aria_label="Weight" locale />
            <Button appearance=ButtonAppearance::Outline attr:r#type="button" on:click=move |_| locale.set("en-US".into())>
                "English"
            </Button>
            <InputOtp value=code name="code" length=4 />
            <RatingGroup value=stars name="stars">
                <RatingGroupLabel>"Stars"</RatingGroupLabel>
                <RatingGroupControl />
            </RatingGroup>
            <TagsInput value=tags name="tags">
                <TagsInputLabel>"Tags"</TagsInputLabel>
                <TagsInputControl>
                    <TagsInputInput placeholder="Add a tag" />
                </TagsInputControl>
            </TagsInput>
            <Button>"Submit"</Button>
            <Button
                appearance=ButtonAppearance::Outline
                attr:r#type="button"
                on:click=move |_| {
                    amount.set(Some(7.0));
                    code.set("12".into());
                }
            >
                "Preset"
            </Button>
        </Form>
        <output data-testid="model">{model}</output>
        <output data-testid="submitted">{submitted}</output>
    }
}
