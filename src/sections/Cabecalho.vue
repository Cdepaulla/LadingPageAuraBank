<script setup lang="ts">
import logo from '@/assets/logo-aura.svg'
import Botao from '@/components/ui/Botao.vue'
import { linksMenu } from '@/data/conteudo'
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
    <nav aria-label="Principal" class="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3 md:px-6 md:py-4">
      <a href="#top" aria-label="Aura Bank — início">
        <img :src="logo" alt="Aura Bank" class="h-9 w-auto md:h-11" />
      </a>

      <ul class="hidden gap-8 text-[15px] font-medium text-text md:flex">
        <li v-for="item in linksMenu" :key="item.link">
          <a :href="item.link" class="hover:text-graphite">{{ item.nome }}</a>
        </li>
      </ul>

      <div class="flex items-center gap-3">
        <Botao cor="transparente" link="#entrar" class="hidden sm:inline-flex">Entrar</Botao>
        <Botao link="#abrir">Abrir conta</Botao>
      </div>
    </nav>
  </header>
</template>
