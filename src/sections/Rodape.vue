<script setup lang="ts">
import logo from '@/assets/logo-aura.svg'
import Icone from '@/components/ui/Icone.vue'
import { atendimento, colunasRodape, linksLegais, redesSociais } from '@/data/conteudo'
</script>

<template>
  <footer class="border-t border-line bg-alt px-5 pt-16 pb-8 text-sm text-muted md:px-6">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-10">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        <div class="flex flex-col gap-3.5">
          <img :src="logo" alt="Aura Bank" class="h-9 w-auto self-start" />
          <span class="leading-relaxed">Conta digital, cartão e investimentos em um só app.</span>
          <div class="flex gap-2.5">
            <a
              v-for="rede in redesSociais"
              :key="rede.icone"
              href="#social"
              :aria-label="rede.nome"
              class="flex size-10 items-center justify-center rounded-full border border-line-strong text-graphite hover:bg-mist"
            >
              <Icone :nome="rede.icone" :tamanho="18" />
            </a>
          </div>
        </div>

        <nav v-for="coluna in colunasRodape" :key="coluna.titulo" :aria-label="coluna.titulo" class="flex flex-col gap-2.5">
          <strong class="font-display text-[15px] text-ink">{{ coluna.titulo }}</strong>
          <a v-for="link in coluna.links" :key="link" href="#rodape" class="hover:text-graphite">{{ link }}</a>
        </nav>

        <div class="flex flex-col gap-2.5">
          <strong class="font-display text-[15px] text-ink">Atendimento</strong>
          <span v-for="contato in atendimento" :key="contato.nome">
            <strong class="text-ink">{{ contato.nome }}</strong> · {{ contato.telefone }}
          </span>
          <span>Chat no app, 24 horas</span>
        </div>
      </div>

      <div class="flex flex-col gap-2.5 border-t border-line pt-6 text-[13px] leading-relaxed">
        <div class="flex flex-wrap gap-x-5 gap-y-2">
          <a v-for="link in linksLegais" :key="link" href="#legal" class="text-graphite underline underline-offset-2">{{ link }}</a>
        </div>
        <span>Aura Bank S.A. · CNPJ [00.000.000/0001-00] · [Endereço da sede], São Paulo – SP</span>
        <span>
          <strong class="text-ink">Projeto fictício de portfólio.</strong> A Aura Bank não é uma instituição financeira
          real e não oferece produtos ou serviços. Design e desenvolvimento por Caio Pereira de Paula.
        </span>
      </div>
    </div>
  </footer>
</template>
