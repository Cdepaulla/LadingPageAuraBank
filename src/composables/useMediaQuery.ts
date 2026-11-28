import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Reage a uma media query (ex.: '(min-width: 1024px)'). */
export function useMediaQuery(query: string) {
  const matches = ref(false)
  let mql: MediaQueryList | null = null
  const update = () => {
    matches.value = mql?.matches ?? false
  }

  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mql = window.matchMedia(query)
    update()
    mql.addEventListener('change', update)
  })
  onBeforeUnmount(() => mql?.removeEventListener('change', update))

  return matches
}
