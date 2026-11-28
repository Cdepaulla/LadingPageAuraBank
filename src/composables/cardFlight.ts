import type { ComputedRef, InjectionKey, Ref } from 'vue'

/** Compartilha entre o Hero e a seção do cartão o estado do "cartão voador". */
export interface CardFlight {
  cardEl: Ref<HTMLElement | null>
  slotEl: Ref<HTMLElement | null>
  enabled: ComputedRef<boolean>
  style: ComputedRef<Record<string, string>>
  progress: Ref<number>
  landed: ComputedRef<boolean>
  flying: ComputedRef<boolean>
}

export const CARD_FLIGHT: InjectionKey<CardFlight> = Symbol('card-flight')
