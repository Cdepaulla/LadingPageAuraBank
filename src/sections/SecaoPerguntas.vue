<script setup lang="ts">
import { ref } from 'vue'
import ItemPergunta from '@/components/ItemPergunta.vue'
import { perguntas } from '@/data/conteudo'

// Guarda qual pergunta está aberta. -1 quer dizer "nenhuma".
const perguntaAberta = ref(0)

function abrirOuFechar(indice: number) {
  if (perguntaAberta.value === indice) {
    perguntaAberta.value = -1
  } else {
    perguntaAberta.value = indice
  }
}
</script>

<template>
  <section id="faq" class="bg-alt px-5 py-16 md:px-6 md:py-24">
    <div class="mx-auto flex max-w-[800px] flex-col gap-8">
      <h2
        class="text-center font-display text-[32px] leading-9 font-bold tracking-[-0.02em] md:text-[44px] md:leading-[48px]"
      >
        Perguntas frequentes
      </h2>
      <div class="flex flex-col gap-3">
        <ItemPergunta
          v-for="(item, indice) in perguntas"
          :key="item.pergunta"
          :id="'resposta-' + indice"
          :pergunta="item.pergunta"
          :resposta="item.resposta"
          :aberta="perguntaAberta === indice"
          @clicar="abrirOuFechar(indice)"
        />
      </div>
    </div>
  </section>
</template>
