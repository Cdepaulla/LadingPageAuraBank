<script setup lang="ts">
import Icone from '@/components/ui/Icone.vue'
import type { NomeIcone } from '@/components/ui/icones'

const props = defineProps<{ icone: NomeIcone; titulo: string; texto: string; link: string }>()
</script>

<template>
  <a
    :href="props.link"
    class="flex h-full flex-col gap-3.5 rounded-[20px] border border-line bg-white p-7 text-ink transition duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
  >
    <span class="flex size-[52px] items-center justify-center rounded-[14px] bg-mist text-graphite">
      <Icone :nome="props.icone" :tamanho="26" />
    </span>
    <h3 class="font-display text-[21px] leading-7 font-bold">{{ props.titulo }}</h3>
    <p class="grow text-[15px] leading-6 text-muted">{{ props.texto }}</p>
    <span class="text-[15px] font-semibold text-graphite">Saiba mais →</span>
  </a>
</template>
