<script setup lang="ts">
const props = defineProps<{
  subtitulo?: string
  titulo: string
  centralizado?: boolean
  escuro?: boolean
}>()
</script>

<template>
  <div class="flex max-w-2xl flex-col gap-3" :class="{ 'mx-auto items-center text-center': props.centralizado }">
    <span
      v-if="props.subtitulo"
      class="text-sm font-semibold uppercase tracking-[0.08em]"
      :class="props.escuro ? 'text-steel' : 'text-graphite'"
    >
      {{ props.subtitulo }}
    </span>
    <h2
      class="font-display text-[32px] leading-9 font-bold tracking-[-0.02em] md:text-[44px] md:leading-[48px]"
      :class="props.escuro ? 'text-white' : 'text-ink'"
    >
      {{ props.titulo }}
    </h2>
  </div>
</template>
