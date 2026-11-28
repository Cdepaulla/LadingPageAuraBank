<script setup lang="ts">
import { computed } from 'vue'

// Se receber "link", o botão vira um <a>. Se não, é um <button> normal.

const props = withDefaults(
  defineProps<{
    cor?: 'principal' | 'transparente' | 'claro' | 'escuro' | 'contorno'
    tamanho?: 'medio' | 'pequeno'
    link?: string
    larguraTotal?: boolean
    tipo?: 'button' | 'submit'
  }>(),
  {
    cor: 'principal',
    tamanho: 'medio',
    link: '',
    larguraTotal: false,
    tipo: 'button',
  },
)

// Classes do Tailwind para cada cor de botão
const classesDasCores = {
  principal: 'bg-graphite text-white hover:bg-graphite-dark',
  transparente: 'text-graphite hover:bg-mist',
  claro: 'bg-white text-ink hover:bg-mist-200',
  escuro: 'bg-ink text-white hover:bg-graphite-darker',
  contorno: 'border border-line-strong text-graphite hover:bg-mist',
}

const classes = computed(() => {
  let resultado =
    'inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-graphite'

  if (props.tamanho === 'medio') {
    resultado += ' min-h-12 rounded-full px-6 text-base'
  } else {
    resultado += ' min-h-10 rounded-xl px-3.5 text-[13px]'
  }

  if (props.larguraTotal) {
    resultado += ' w-full'
  }

  resultado += ' ' + classesDasCores[props.cor]
  return resultado
})
</script>

<template>
  <a v-if="props.link" :href="props.link" :class="classes"><slot /></a>
  <button v-else :type="props.tipo" :class="classes"><slot /></button>
</template>
