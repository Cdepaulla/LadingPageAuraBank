<script setup lang="ts">
import { icones, type NomeIcone } from './icones'

const props = withDefaults(defineProps<{ nome: NomeIcone; tamanho?: number; espessura?: number }>(), {
  tamanho: 24,
  espessura: 2,
})
</script>

<template>
  <svg
    :width="props.tamanho"
    :height="props.tamanho"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="props.espessura"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="icones[props.nome]" />
  </svg>
</template>
