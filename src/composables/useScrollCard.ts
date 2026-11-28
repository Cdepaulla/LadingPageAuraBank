import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

/**
 * Faz um elemento (o cartão do topo) descer junto com a rolagem até encaixar
 * em outro elemento (o espaço tracejado da seção do cartão).
 *
 * - O cartão fica parado na tela enquanto a página rola.
 * - No caminho ele se desloca na horizontal e cresce até o tamanho do encaixe.
 * - Ao chegar, para ali e segue a página normalmente.
 */
export function useScrollCard(card: Ref<HTMLElement | null>, slot: Ref<HTMLElement | null>, enabled: Ref<boolean>) {
  const x = ref(0)
  const y = ref(0)
  const scale = ref(1)
  const progress = ref(0)
  let base: { top: number; left: number; width: number } | null = null

  const reset = () => {
    x.value = 0
    y.value = 0
    scale.value = 1
    progress.value = 0
  }

  const update = () => {
    if (!enabled.value || !base || !slot.value) {
      reset()
      return
    }
    const s = slot.value.getBoundingClientRect()
    const scrollY = window.scrollY
    const distance = s.top + scrollY - base.top
    if (distance <= 0) return
    const ny = Math.min(Math.max(scrollY, 0), distance)
    const p = ny / distance
    x.value = (s.left - base.left) * p
    y.value = ny
    scale.value = 1 + (s.width / base.width - 1) * p
    progress.value = p
  }

  /** Mede a posição "natural" do cartão, descontando o deslocamento atual. */
  const measure = () => {
    const el = card.value
    if (!el) return
    const r = el.getBoundingClientRect()
    base = { top: r.top + window.scrollY - y.value, left: r.left - x.value, width: r.width / scale.value }
    update()
  }

  onMounted(() => {
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    requestAnimationFrame(measure)
    document.fonts?.ready.then(measure)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', measure)
  })
  watch(enabled, () => {
    reset()
    nextTick(measure)
  })

  const landed = computed(() => progress.value >= 0.999)
  const flying = computed(() => progress.value > 0.001 && !landed.value)
  const style = computed(() => ({
    transform: `translate(${x.value.toFixed(1)}px, ${y.value.toFixed(1)}px) scale(${scale.value.toFixed(4)})`,
    transformOrigin: 'top left',
  }))

  return { style, progress, landed, flying }
}
