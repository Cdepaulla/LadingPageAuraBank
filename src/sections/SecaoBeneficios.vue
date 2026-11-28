<script setup lang="ts">
import CardBeneficio from '@/components/cards/CardBeneficio.vue'
import TituloSecao from '@/components/ui/TituloSecao.vue'
import { beneficios } from '@/data/conteudo'
</script>

<template>
  <section id="conta" class="bg-alt px-5 py-16 md:px-6 md:py-24">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-12">
      <TituloSecao subtitulo="Conta digital" titulo="Tudo que um banco faz. Sem a parte chata." />
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <CardBeneficio
          v-for="beneficio in beneficios"
          :key="beneficio.titulo"
          :icone="beneficio.icone"
          :titulo="beneficio.titulo"
          :texto="beneficio.texto"
        />
      </div>
    </div>
  </section>
</template>
