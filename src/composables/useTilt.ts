import { computed, ref, type Ref } from 'vue'

/**
 * Inclina um elemento em 3D seguindo o mouse e move um reflexo de luz por cima.
 * Só age quando `active` é verdadeiro (ex.: cartão parado no topo, em telas com mouse).
 */
export function useTilt(target: Ref<HTMLElement | null>, active: Ref<boolean>, maxY = 18, maxX = 14) {
  const tx = ref(0)
  const ty = ref(0)
  const hovering = ref(false)

  const onMove = (event: MouseEvent) => {
    const el = target.value
    if (!active.value || !el) return
    const r = el.getBoundingClientRect()
    tx.value = Math.max(-1, Math.min(1, (event.clientX - (r.left + r.width / 2)) / 240))
    ty.value = Math.max(-1, Math.min(1, (event.clientY - (r.top + r.height / 2)) / 180))
    hovering.value = true
  }

  const onLeave = () => {
    tx.value = 0
    ty.value = 0
    hovering.value = false
  }

  const on = computed(() => hovering.value && active.value)

  const tiltStyle = computed(() => ({
    transform: on.value
      ? `perspective(900px) rotateY(${(tx.value * maxY).toFixed(2)}deg) rotateX(${(-ty.value * maxX).toFixed(2)}deg) scale(1.04)`
      : 'none',
  }))

  const glareStyle = computed(() => ({
    background: `radial-gradient(circle at ${50 + tx.value * 40}% ${50 + ty.value * 40}%, rgba(255,255,255,${on.value ? 0.22 : 0}) 0%, rgba(255,255,255,0) 55%)`,
  }))

  return { onMove, onLeave, tiltStyle, glareStyle }
}
