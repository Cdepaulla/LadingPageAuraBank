<script setup lang="ts">
import ItemSeguranca from '@/components/cards/ItemSeguranca.vue'
import TituloSecao from '@/components/ui/TituloSecao.vue'
import { itensSeguranca } from '@/data/conteudo'
</script>

<template>
  <section id="seguranca" class="px-5 py-16 md:px-6 md:py-[104px]">
    <div class="mx-auto flex max-w-[1200px] flex-col items-center gap-14 lg:flex-row">
      <div class="flex w-full flex-col gap-[18px] lg:w-[420px] lg:shrink-0">
        <TituloSecao subtitulo="Segurança" titulo="Seu dinheiro protegido em cada detalhe." />
        <p class="text-lg leading-[30px] text-muted">
          Camadas de proteção que trabalham o tempo todo, para você usar o banco com tranquilidade.
        </p>
        <a href="#ajuda" class="font-semibold text-graphite underline-offset-4 hover:underline">
          Conheça nossas práticas de segurança →
        </a>
      </div>
      <div class="grid w-full gap-4 sm:grid-cols-2">
        <ItemSeguranca
          v-for="item in itensSeguranca"
          :key="item.titulo"
          :icone="item.icone"
          :titulo="item.titulo"
          :texto="item.texto"
        />
      </div>
    </div>
  </section>
</template>
