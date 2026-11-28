<script setup lang="ts">
import imagemCartao from '@/assets/cartao-aura.svg'

const props = withDefaults(defineProps<{ descricao?: string; sombraForte?: boolean }>(), {
  descricao: '',
  sombraForte: true,
})
</script>

<template>
  <!-- O SVG exportado do Figma vem girado 11,34°; aqui ele é desfeito para o cartão ficar reto. -->
  <div class="relative aspect-[304/169] w-full">
    <img
      :src="imagemCartao"
      :alt="props.descricao"
      class="pointer-events-none absolute top-1/2 left-1/2 w-[109.2%] max-w-none select-none"
      :class="
        props.sombraForte
          ? 'drop-shadow-[0_28px_40px_rgba(0,0,0,0.35)]'
          : 'drop-shadow-[0_20px_32px_rgba(0,0,0,0.25)]'
      "
      style="transform: translate(-50%, -50%) rotate(11.3438deg)"
      draggable="false"
    />
    <!-- Acabamento acetinado e brilho passando -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden rounded-[6.6%/11.8%]"
      style="
        background: linear-gradient(
          125deg,
          rgba(255, 255, 255, 0.1) 0%,
          rgba(255, 255, 255, 0) 30%,
          rgba(255, 255, 255, 0.14) 52%,
          rgba(255, 255, 255, 0) 70%,
          rgba(255, 255, 255, 0.06) 100%
        );
      "
    >
      <div class="card-shine absolute inset-y-0 left-0 w-2/5 bg-white/10" />
    </div>
  </div>
</template>
