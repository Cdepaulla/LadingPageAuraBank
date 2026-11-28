<script setup lang="ts">
import { inject } from 'vue'
import CartaoCredito from '@/components/CartaoCredito.vue'
import Botao from '@/components/ui/Botao.vue'
import Icone from '@/components/ui/Icone.vue'
import TituloSecao from '@/components/ui/TituloSecao.vue'
import { CARD_FLIGHT } from '@/composables/cardFlight'
import { vantagensCartao } from '@/data/conteudo'

// ---- Cartão flutuante: este é o espaço onde o cartão do topo encaixa ----
const flight = inject(CARD_FLIGHT)!
const setSlot = (el: unknown) => {
  flight.slotEl.value = el instanceof HTMLElement ? el : null
}
</script>

<template>
  <section id="cartao" class="px-5 py-16 md:px-6 md:py-[104px]">
    <div class="mx-auto flex max-w-[1200px] flex-col-reverse items-center gap-16 lg:flex-row">
      <div class="flex w-full flex-1 justify-center py-6 lg:py-10">
        <!-- Espaço onde o cartão do topo encaixa (desktop). No celular, mostra o cartão direto. -->
        <div
          :ref="setSlot"
          class="aspect-[304/169] w-full max-w-[380px] rounded-[22px] border-2 border-dashed transition-colors"
          :class="flight.enabled.value && !flight.landed.value ? 'border-line-strong' : 'border-transparent'"
        >
          <div v-if="!flight.enabled.value" class="card-spin">
            <CartaoCredito descricao="Cartão Aura Bank preto metálico" />
          </div>
        </div>
      </div>

      <div class="flex min-w-0 flex-1 flex-col gap-5">
        <TituloSecao subtitulo="Cartão Aura" titulo="Um cartão sem anuidade que trabalha por você." />
        <p class="text-lg leading-[30px] text-muted">
          Crédito e débito no mesmo cartão, controle total pelo app e cartão virtual para compras online.
        </p>
        <ul class="flex flex-col gap-3.5">
          <li v-for="vantagem in vantagensCartao" :key="vantagem" class="flex items-center gap-3">
            <Icone nome="check" :tamanho="22" :espessura="2.4" class="text-graphite" />{{ vantagem }}
          </li>
        </ul>
        <Botao link="#abrir" class="self-start">Pedir meu cartão</Botao>
      </div>
    </div>
  </section>
</template>
