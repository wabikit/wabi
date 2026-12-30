import { onMounted, ref } from "vue"

/** False during SSR and hydration, so teleported markup hydrates in place. */
export function useMounted() {
  const mounted = ref(false)
  onMounted(() => (mounted.value = true))
  return mounted
}
