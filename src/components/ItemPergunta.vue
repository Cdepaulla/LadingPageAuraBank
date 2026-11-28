<script setup lang="ts">
const props = defineProps<{ id: string; pergunta: string; resposta: string; aberta: boolean }>()
const emit = defineEmits(['clicar'])
</script>

<template>
  <div class="rounded-2xl border border-line bg-white">
    <button
      type="button"
      class="flex min-h-16 w-full items-center justify-between gap-4 px-6 py-[18px] text-left text-[17px] font-semibold text-ink"
      :aria-expanded="props.aberta"
      :aria-controls="props.id"
      @click="emit('clicar')"
    >
      <span>{{ props.pergunta }}</span>
      <span aria-hidden="true" class="text-2xl text-graphite">{{ props.aberta ? '−' : '+' }}</span>
    </button>
    <p v-show="props.aberta" :id="props.id" class="px-6 pb-[22px] text-[15px] leading-6 text-muted">
      {{ props.resposta }}
    </p>
  </div>
</template>
