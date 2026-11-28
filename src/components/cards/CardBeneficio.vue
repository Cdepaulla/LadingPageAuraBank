<script setup lang="ts">
import Icone from '@/components/ui/Icone.vue'
import type { NomeIcone } from '@/components/ui/icones'

const props = defineProps<{ icone: NomeIcone; titulo: string; texto: string }>()
</script>

<template>
  <div class="flex h-full flex-col gap-3.5 rounded-[20px] border border-line bg-white p-7 text-ink">
    <span class="flex size-12 items-center justify-center rounded-[14px] bg-mist text-graphite">
      <Icone :nome="props.icone" :tamanho="24" />
    </span>
    <h3 class="font-display text-xl leading-7 font-bold">{{ props.titulo }}</h3>
    <p class="grow text-[15px] leading-6 text-muted">{{ props.texto }}</p>
  </div>
</template>
