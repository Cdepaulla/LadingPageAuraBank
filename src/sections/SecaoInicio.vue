<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import CartaoCredito from '@/components/CartaoCredito.vue'
import Botao from '@/components/ui/Botao.vue'
import Icone from '@/components/ui/Icone.vue'
import { CARD_FLIGHT } from '@/composables/cardFlight'
import { useTilt } from '@/composables/useTilt'
import { destaquesInicio } from '@/data/conteudo'

// ---- Cartão flutuante (desce com a rolagem e inclina com o mouse) ----
const flight = inject(CARD_FLIGHT)!
const setCard = (el: unknown) => {
  flight.cardEl.value = el instanceof HTMLElement ? el : null
}

const tiltEl = ref<HTMLElement | null>(null)
const tiltActive = computed(() => flight.enabled.value && flight.progress.value <= 0.001)
const { onMove, onLeave, tiltStyle, glareStyle } = useTilt(tiltEl, tiltActive)

const cardClass = computed(() => {
  if (flight.landed.value) return 'card-spin'
  if (flight.flying.value) return ''
  return 'card-float-a'
})
const innerStyle = computed(() =>
  flight.flying.value ? { transform: `rotate(${(-8 * (1 - flight.progress.value)).toFixed(2)}deg)` } : {},
)

// ---- Formulário de e-mail (sem envio real, é um projeto fictício) ----
const email = ref('')
const situacao = ref('') // '' = nada ainda, 'certo' = e-mail válido, 'erro' = e-mail inválido

function emailValido(texto: string) {
  const emailLimpo = texto.trim()
  const temArroba = emailLimpo.includes('@')
  const temPonto = emailLimpo.includes('.')
  const temEspaco = emailLimpo.includes(' ')
  return temArroba && temPonto && !temEspaco
}

function enviar() {
  if (emailValido(email.value)) {
    situacao.value = 'certo'
  } else {
    situacao.value = 'erro'
  }
}
</script>

<template>
  <section
    id="top"
    class="mx-auto flex max-w-[1200px] flex-col items-center gap-14 px-5 pt-12 pb-16 md:px-6 lg:flex-row lg:pt-[88px] lg:pb-24"
  >
    <div class="flex min-w-0 flex-1 flex-col gap-6">
      <span class="self-start rounded-full bg-mist px-3.5 py-2 text-[15px] font-semibold text-graphite">
        Conta digital gratuita
      </span>
      <h1 class="font-display text-[40px] leading-[44px] font-bold tracking-[-0.03em] md:text-[64px] md:leading-[66px]">
        Seu dinheiro com uma nova aura.
      </h1>
      <p class="max-w-[520px] text-[19px] leading-[30px] text-muted">
        Conta, cartão e investimentos em um só app. Sem tarifas escondidas, com tudo que você precisa a um toque.
      </p>

      <form class="flex max-w-[520px] flex-col gap-3 sm:flex-row" novalidate @submit.prevent="enviar">
        <label for="email-inicio" class="sr-only">Seu e-mail</label>
        <input
          id="email-inicio"
          v-model="email"
          type="email"
          autocomplete="email"
          placeholder="Seu melhor e-mail"
          class="h-[52px] min-w-0 flex-1 rounded-full border px-[18px] text-base outline-none focus:border-graphite"
          :class="situacao === 'erro' ? 'border-red-600' : 'border-line-strong'"
          :aria-invalid="situacao === 'erro'"
          aria-describedby="mensagem-email"
        />
        <Botao tipo="submit">Abrir minha conta</Botao>
      </form>

      <p id="mensagem-email" aria-live="polite" class="-mt-3 min-h-5 text-sm">
        <span v-if="situacao === 'erro'" class="text-red-700">Digite um e-mail válido.</span>
        <span v-if="situacao === 'certo'" class="text-success">Tudo certo! Enviamos o próximo passo para o seu e-mail.</span>
      </p>

      <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <li v-for="destaque in destaquesInicio" :key="destaque" class="flex items-center gap-2">
          <Icone nome="check" :tamanho="18" :espessura="2.5" class="text-success" />{{ destaque }}
        </li>
      </ul>
    </div>

    <div class="w-full max-w-[520px] lg:flex-1" @mousemove="onMove" @mouseleave="onLeave">
      <div class="relative aspect-[520/460] w-full">
        <div aria-hidden="true" class="absolute top-[8.7%] left-[13.5%] aspect-square w-[73%] rounded-full bg-mist" />
        <div aria-hidden="true" class="card-float-b absolute top-[9%] left-[36%] w-[65%]">
          <CartaoCredito :sombra-forte="false" />
        </div>
        <!-- Cartão da frente: desce com a rolagem, encaixa e gira (só no desktop) -->
        <div :ref="setCard" class="absolute top-[43%] left-[3%] z-10 w-[65%] will-change-transform" :style="flight.style.value">
          <div ref="tiltEl" class="relative transition-transform duration-200 ease-out" :style="tiltStyle">
            <div :class="cardClass" :style="innerStyle">
              <CartaoCredito descricao="Cartão Aura Bank preto metálico, final 6767" />
            </div>
            <div aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-[6.6%/11.8%]" :style="glareStyle" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
