<script setup lang="ts">
const props = defineProps<{ numero: number; titulo: string; texto: string }>()
</script>

<template>
  <div class="flex flex-col gap-3.5 rounded-[20px] border border-line p-8">
    <span class="flex size-11 items-center justify-center rounded-full bg-graphite font-display text-lg font-bold text-white">
      {{ props.numero }}
    </span>
    <h3 class="font-display text-xl leading-7 font-bold">{{ props.titulo }}</h3>
    <p class="text-[15px] leading-6 text-muted">{{ props.texto }}</p>
  </div>
</template>
