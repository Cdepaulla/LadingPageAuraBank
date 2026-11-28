<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { CARD_FLIGHT } from '@/composables/cardFlight'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { useScrollCard } from '@/composables/useScrollCard'
import Cabecalho from '@/sections/Cabecalho.vue'
import SecaoInicio from '@/sections/SecaoInicio.vue'
import SecaoBeneficios from '@/sections/SecaoBeneficios.vue'
import SecaoProdutos from '@/sections/SecaoProdutos.vue'
import SecaoCartao from '@/sections/SecaoCartao.vue'
import SecaoPlanos from '@/sections/SecaoPlanos.vue'
import SecaoSimulador from '@/sections/SecaoSimulador.vue'
import SecaoPassos from '@/sections/SecaoPassos.vue'
import SecaoSeguranca from '@/sections/SecaoSeguranca.vue'
import SecaoPerguntas from '@/sections/SecaoPerguntas.vue'
import SecaoChamada from '@/sections/SecaoChamada.vue'
import Rodape from '@/sections/Rodape.vue'

// ---- Cartão flutuante ----
// O cartão só "voa" no desktop e quando o usuário não pediu movimento reduzido.
const isDesktop = useMediaQuery('(min-width: 1024px)')
const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
const enabled = computed(() => isDesktop.value && !reducedMotion.value)

const cardEl = ref<HTMLElement | null>(null)
const slotEl = ref<HTMLElement | null>(null)
const flight = useScrollCard(cardEl, slotEl, enabled)

provide(CARD_FLIGHT, { cardEl, slotEl, enabled, ...flight })
</script>

<template>
  <Cabecalho />
  <!-- overflow-x-clip: os cartões inclinados não criam rolagem lateral no celular -->
  <main class="overflow-x-clip">
    <SecaoInicio />
    <SecaoBeneficios />
    <SecaoProdutos />
    <SecaoCartao />
    <SecaoPlanos />
    <SecaoSimulador />
    <SecaoPassos />
    <SecaoSeguranca />
    <SecaoPerguntas />
    <SecaoChamada />
  </main>
  <Rodape />
</template>
