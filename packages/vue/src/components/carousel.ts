import * as carousel from "@zag-js/carousel"
import type { PropTypes } from "@zag-js/vue"
import { h, onBeforeUnmount, onMounted, ref, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { chevronLeft, chevronRight } from "../lib/icons"
import { part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.carousel
const index = { index: { type: Number, required: true as const } }
const context = createContext<{ api: ComputedRef<carousel.Api<PropTypes>> }>("Carousel")

export const Carousel = part("Carousel", "div", {
  recipe: r.root,
  props: {
    id: String,
    slideCount: { type: Number, required: true as const },
    slidesPerPage: { type: Number, default: 1 },
    slidesPerMove: { type: Number, default: 1 },
    loop: Boolean, autoplay: Boolean,
    orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    /** Zero-based, use with v-model:page. */
    page: Number,
  },
  emits: { "update:page": (_page: number) => true },
  setup(props, { emit }) {
    const announcement = ref("")
    const { api } = useZag(carousel.machine, carousel.connect, () => ({
      id: props.id, slideCount: props.slideCount, slidesPerPage: props.slidesPerPage, slidesPerMove: props.slidesPerMove,
      loop: props.loop, orientation: props.orientation, autoplay: props.autoplay, page: props.page,
      onPageChange: ({ page }) => {
        announcement.value = `Slide ${page + 1} of ${Math.ceil(props.slideCount / props.slidesPerPage)}`
        emit("update:page", page)
      },
    }))
    context.provide({ api })
    // Snap points measured while hidden (inside a closed tab, say) are all zero.
    const el = ref<HTMLElement>()
    let observer: IntersectionObserver | undefined
    onMounted(() => {
      observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && api.value.refresh())
      observer.observe(el.value!)
    })
    onBeforeUnmount(() => observer?.disconnect())
    return (slot) => ({
      attrs: { ...api.value.getRootProps(), ref: el },
      children: [slot(), h("span", { role: "status", "aria-atomic": "true", class: "sr-only" }, announcement.value)],
    })
  },
})
export const CarouselItemGroup = part("CarouselItemGroup", "div", {
  recipe: r.item_group,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getItemGroupProps() })
  },
})
export const CarouselItem = part("CarouselItem", "div", {
  recipe: r.item,
  props: index,
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getItemProps(props) })
  },
})
export const CarouselControl = part("CarouselControl", "div", {
  recipe: r.control,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getControlProps() })
  },
})
export const CarouselPrevTrigger = part("CarouselPrevTrigger", "button", {
  recipe: r.prev_trigger,
  setup() {
    const { api } = context.use()
    return (slot) => ({ attrs: api.value.getPrevTriggerProps(), children: slot() ?? [chevronLeft()] })
  },
})
export const CarouselNextTrigger = part("CarouselNextTrigger", "button", {
  recipe: r.next_trigger,
  setup() {
    const { api } = context.use()
    return (slot) => ({ attrs: api.value.getNextTriggerProps(), children: slot() ?? [chevronRight()] })
  },
})
export const CarouselIndicatorGroup = part("CarouselIndicatorGroup", "div", {
  recipe: r.indicator_group,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getIndicatorGroupProps() })
  },
})
export const CarouselIndicator = part("CarouselIndicator", "button", {
  recipe: r.indicator,
  props: index,
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getIndicatorProps(props) })
  },
})
