<script setup lang="ts">
import Botao from '@/components/ui/Botao.vue'
import type { Plano } from '@/data/conteudo'

const props = defineProps<{ plano: Plano }>()
</script>

<template>
  <article
    class="flex flex-col gap-[22px] rounded-3xl p-8"
    :class="props.plano.destaque ? 'metal-black text-white' : 'border border-line bg-white text-ink'"
  >
    <div class="flex items-center justify-between gap-3">
      <h3 class="font-display text-[26px] leading-8 font-bold">{{ props.plano.nome }}</h3>
      <span v-if="props.plano.destaque" class="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
        Mais completo
      </span>
    </div>

    <p class="text-[15px] leading-6" :class="props.plano.destaque ? 'text-mist-200' : 'text-muted'">
      {{ props.plano.descricao }}
    </p>

    <dl class="flex flex-col">
      <div
        v-for="linha in props.plano.linhas"
        :key="linha.nome"
        class="flex items-start justify-between gap-4 border-t py-3 text-[15px]"
        :class="props.plano.destaque ? 'border-white/15' : 'border-line'"
      >
        <dt :class="props.plano.destaque ? 'text-mist-200' : 'text-muted'">{{ linha.nome }}</dt>
        <dd class="text-right font-semibold">{{ linha.valor }}</dd>
      </div>
    </dl>

    <Botao :cor="props.plano.destaque ? 'claro' : 'principal'" link="#abrir" largura-total>
      {{ props.plano.textoBotao }}
    </Botao>
  </article>
</template>
