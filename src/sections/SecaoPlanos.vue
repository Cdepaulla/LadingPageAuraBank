<script setup lang="ts">
import CardPlano from '@/components/cards/CardPlano.vue'
import TituloSecao from '@/components/ui/TituloSecao.vue'
import { planos } from '@/data/conteudo'
</script>

<template>
  <section id="planos" class="bg-alt px-5 py-16 md:px-6 md:py-[104px]">
    <div class="mx-auto flex max-w-[1000px] flex-col gap-12">
      <TituloSecao subtitulo="Planos" titulo="Escolha o cartão ideal para você." centralizado />
      <div class="grid gap-6 md:grid-cols-2">
        <CardPlano v-for="plano in planos" :key="plano.nome" :plano="plano" />
      </div>
      <p class="text-center text-[13px] text-muted">
        Valores e benefícios ilustrativos de um projeto fictício. Limite sujeito a análise de crédito.
      </p>
    </div>
  </section>
</template>
