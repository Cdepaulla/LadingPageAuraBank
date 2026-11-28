<script setup lang="ts">
import Botao from '@/components/ui/Botao.vue'
import { gerarQrCodeIlustrativo } from '@/utils/qrCode'

// Monta a lista de quadradinhos pretos do QR Code (cada um tem 6x6 no desenho)
const grade = gerarQrCodeIlustrativo()
const quadradosPretos: { x: number; y: number }[] = []

for (let linha = 0; linha < grade.length; linha++) {
  for (let coluna = 0; coluna < grade[linha].length; coluna++) {
    if (grade[linha][coluna]) {
      quadradosPretos.push({ x: coluna * 6, y: linha * 6 })
    }
  }
}
</script>

<template>
  <section id="abrir" class="px-5 py-16 md:px-6 md:py-24">
    <div
      class="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 rounded-[32px] bg-graphite px-6 py-12 text-white md:px-12 md:py-16 lg:flex-row lg:items-center"
    >
      <div class="flex max-w-[560px] flex-col gap-3.5">
        <h2 class="font-display text-[32px] leading-9 font-bold tracking-[-0.02em] md:text-[44px] md:leading-[48px]">
          Pronto para deixar seu dinheiro mais leve?
        </h2>
        <p class="text-lg text-mist-200">Baixe o app e abra sua conta grátis agora.</p>
      </div>

      <div class="flex flex-col gap-5 rounded-3xl bg-white p-5 text-ink sm:flex-row sm:items-center">
        <svg
          viewBox="0 0 126 126"
          class="size-[132px] shrink-0 rounded-xl border border-line bg-white p-2"
          role="img"
          aria-label="QR Code para baixar o app Aura (ilustrativo)"
        >
          <rect
            v-for="quadrado in quadradosPretos"
            :key="quadrado.x + '-' + quadrado.y"
            :x="quadrado.x"
            :y="quadrado.y"
            width="6"
            height="6"
            fill="#0F172A"
          />
        </svg>

        <div class="flex max-w-[220px] flex-col gap-2.5">
          <strong class="font-display text-lg">Baixe o app Aura</strong>
          <span class="text-sm leading-[21px] text-muted">Aponte a câmera do celular para o QR Code ou baixe na sua loja.</span>
          <div class="flex flex-wrap gap-2">
            <Botao cor="escuro" tamanho="pequeno" link="#app-store">App Store</Botao>
            <Botao cor="escuro" tamanho="pequeno" link="#google-play">Google Play</Botao>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
