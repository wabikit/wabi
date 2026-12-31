use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="grid gap-8">
            {[TabsVariant::Pill, TabsVariant::Underline]
                .map(|variant| {
                    view! {
                        <Tabs value="day" variant>
                            <TabsList attr:aria-label=format!("Period, {}", variant.as_str())>
                                <TabsTrigger value="day">"Day"</TabsTrigger>
                                <TabsTrigger value="week">"Week"</TabsTrigger>
                                <TabsTrigger value="month">"Month"</TabsTrigger>
                            </TabsList>
                            <TabsContent value="day">"Today"</TabsContent>
                            <TabsContent value="week">"This week"</TabsContent>
                            <TabsContent value="month">"This month"</TabsContent>
                        </Tabs>
                    }
                })
                .collect_view()}
        </div>
    }
}
