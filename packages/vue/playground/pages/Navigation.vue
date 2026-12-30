<script setup lang="ts">
import { ref } from "vue"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Carousel, CarouselControl, CarouselIndicator, CarouselIndicatorGroup,
  CarouselItem, CarouselItemGroup, CarouselNextTrigger, CarouselPrevTrigger, Collapsible, CollapsibleContent, CollapsibleTrigger,
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, Splitter,
  SplitterPanel, SplitterResizeTrigger, Tabs, TabsContent, TabsList, TabsTrigger, TreeView,
} from "../../src"

const tab = ref("one")
const files = [
  { value: "src", label: "src", icon: "folder" as const, children: [{ value: "index", label: "index.ts", icon: "file" as const }, { value: "lib", label: "lib", children: [{ value: "cn", label: "cn.ts" }] }] },
  { value: "readme", label: "README.md", icon: "file" as const },
]
const picked = ref<string[]>([])
const checked = ref<string[]>([])
const sizes = ref([50, 50])
const page = ref(0)
</script>

<template>
  <NavigationMenu aria-label="Main">
    <NavigationMenuList>
      <NavigationMenuItem value="products">
        <NavigationMenuTrigger value="products">Products</NavigationMenuTrigger>
        <NavigationMenuContent value="products"><NavigationMenuLink value="products" href="#wabi">Wabi</NavigationMenuLink></NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
  <Accordion :default-value="['a']">
    <AccordionItem value="a"><AccordionTrigger value="a" :level="2">First</AccordionTrigger><AccordionContent value="a">First body</AccordionContent></AccordionItem>
    <AccordionItem value="b"><AccordionTrigger value="b" :level="2">Second</AccordionTrigger><AccordionContent value="b">Second body</AccordionContent></AccordionItem>
  </Accordion>
  <Collapsible><CollapsibleTrigger>More details</CollapsibleTrigger><CollapsibleContent>Hidden body</CollapsibleContent></Collapsible>
  <Tabs v-model="tab" variant="underline">
    <TabsList aria-label="Sections"><TabsTrigger value="one">One</TabsTrigger><TabsTrigger value="off" disabled>Off</TabsTrigger><TabsTrigger value="two">Two</TabsTrigger></TabsList>
    <TabsContent value="one">Panel one</TabsContent><TabsContent value="two">Panel two</TabsContent>
  </Tabs>
  <TreeView v-model:selected="picked" :items="files" label="Files" />
  <TreeView v-model:checked="checked" :items="files" label="Pick files" with-checkboxes :default-expanded="['src']" />
  <output data-testid="tree">{{ picked.join() }}|{{ checked.join() }}</output>
  <Carousel v-model:page="page" :slide-count="3" aria-label="Photos">
    <CarouselItemGroup><CarouselItem v-for="i in 3" :key="i" :index="i - 1"><div class="grid h-32 place-items-center bg-muted">Slide {{ i }}</div></CarouselItem></CarouselItemGroup>
    <CarouselControl>
      <CarouselPrevTrigger /><CarouselIndicatorGroup><CarouselIndicator v-for="i in 3" :key="i" :index="i - 1" /></CarouselIndicatorGroup><CarouselNextTrigger />
    </CarouselControl>
  </Carousel>
  <div class="h-32"><Splitter v-model:size="sizes" :panels="[{ id: 'a', minSize: 20 }, { id: 'b', minSize: 20 }]" class="rounded-md border border-border">
    <SplitterPanel id="a">Left</SplitterPanel><SplitterResizeTrigger id="a:b" /><SplitterPanel id="b">Right</SplitterPanel>
  </Splitter></div>
  <output data-testid="nav-state">{{ page }} {{ sizes.map(Math.round).join() }}</output>
</template>
