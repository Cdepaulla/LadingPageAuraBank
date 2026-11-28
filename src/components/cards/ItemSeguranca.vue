<script setup lang="ts">
import Icone from '@/components/ui/Icone.vue'
import type { NomeIcone } from '@/components/ui/icones'

const props = defineProps<{ icone: NomeIcone; titulo: string; texto: string }>()
</script>

<template>
  <div class="flex items-start gap-3.5 rounded-[18px] border border-line bg-white p-5">
    <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-mist text-graphite">
      <Icone :nome="props.icone" :tamanho="22" />
    </span>
    <div class="flex flex-col gap-1">
      <h3 class="font-display text-[17px] leading-6 font-bold">{{ props.titulo }}</h3>
      <p class="text-sm leading-[22px] text-muted">{{ props.texto }}</p>
    </div>
  </div>
</template>
