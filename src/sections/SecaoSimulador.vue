<script setup lang="ts">
import { computed, ref } from 'vue'
import Botao from '@/components/ui/Botao.vue'
import TituloSecao from '@/components/ui/TituloSecao.vue'
import { formatarReal } from '@/utils/formatar'
import { calcularRendimento } from '@/utils/simulador'

// Valores iniciais dos controles deslizantes
const valor = ref(2000)
const meses = ref(12)

const resultado = computed(() => calcularRendimento(valor.value, meses.value))

const textoMeses = computed(() => {
  if (meses.value === 1) {
    return '1 mês'
  }
  return meses.value + ' meses'
})
</script>

<template>
  <section id="investir" class="bg-night px-5 py-16 text-white md:px-6 md:py-[104px]">
    <div class="mx-auto flex max-w-[1200px] flex-col items-center gap-14 lg:flex-row">
      <div class="flex min-w-0 flex-1 flex-col gap-5">
        <TituloSecao subtitulo="Investimentos" titulo="Veja seu dinheiro render desde o primeiro dia." escuro />
        <p class="text-lg leading-[30px] text-mist-200">
          Simule quanto o seu saldo pode render na Caixinha Aura, com liquidez diária.
        </p>
      </div>

      <div class="flex w-full min-w-0 flex-1 flex-col gap-6 rounded-3xl bg-white p-6 text-ink md:p-8">
        <div class="flex flex-col gap-2.5">
          <label for="simulador-valor" class="flex justify-between text-[15px] font-semibold">
            <span>Quanto você quer guardar</span>
            <span class="text-graphite">{{ formatarReal(valor) }}</span>
          </label>
          <input
            id="simulador-valor"
            v-model.number="valor"
            type="range"
            min="100"
            max="20000"
            step="100"
            class="w-full accent-graphite"
          />
        </div>

        <div class="flex flex-col gap-2.5">
          <label for="simulador-meses" class="flex justify-between text-[15px] font-semibold">
            <span>Por quanto tempo</span>
            <span class="text-graphite">{{ textoMeses }}</span>
          </label>
          <input
            id="simulador-meses"
            v-model.number="meses"
            type="range"
            min="1"
            max="60"
            step="1"
            class="w-full accent-graphite"
          />
        </div>

        <div class="flex flex-col gap-1.5 rounded-2xl bg-mist px-6 py-5" aria-live="polite">
          <span class="text-sm text-muted">Você terá aproximadamente</span>
          <span class="font-display text-4xl font-bold text-graphite md:text-[40px]" data-test="total">
            {{ formatarReal(resultado.total) }}
          </span>
          <span class="text-sm text-muted">
            Rendimento de {{ formatarReal(resultado.ganho) }} · taxa ilustrativa de 0,9% ao mês
          </span>
        </div>

        <Botao link="#abrir" largura-total>Começar a investir</Botao>
      </div>
    </div>
  </section>
</template>
