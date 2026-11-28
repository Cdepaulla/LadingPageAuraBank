<script setup lang="ts">
import CardPasso from '@/components/cards/CardPasso.vue'
import { passos } from '@/data/conteudo'
</script>

<template>
  <section class="px-5 py-16 md:px-6 md:py-[104px]">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-12">
      <h2
        class="text-center font-display text-[32px] leading-9 font-bold tracking-[-0.02em] md:text-[44px] md:leading-[48px]"
      >
        Abra sua conta em 3 passos
      </h2>
      <div class="grid gap-6 md:grid-cols-3">
        <CardPasso
          v-for="(passo, indice) in passos"
          :key="passo.titulo"
          :numero="indice + 1"
          :titulo="passo.titulo"
          :texto="passo.texto"
        />
      </div>
    </div>
  </section>
</template>
