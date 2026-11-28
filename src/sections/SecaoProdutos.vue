<script setup lang="ts">
import CardProduto from '@/components/cards/CardProduto.vue'
import TituloSecao from '@/components/ui/TituloSecao.vue'
import { produtos } from '@/data/conteudo'
</script>

<template>
  <section id="produtos" class="px-5 py-16 md:px-6 md:py-[104px]">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-12">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <TituloSecao subtitulo="Produtos" titulo="Tudo o que você precisa, em um só app." />
        <a href="#abrir" class="font-semibold text-graphite hover:text-graphite-darker">Ver todos os produtos →</a>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <CardProduto
          v-for="produto in produtos"
          :key="produto.titulo"
          :icone="produto.icone"
          :titulo="produto.titulo"
          :texto="produto.texto"
          link="#abrir"
        />
      </div>
    </div>
  </section>
</template>
