import { describe, expect, it } from 'vitest'
import { formatarReal } from '@/utils/formatar'
import { TAXA_MENSAL, calcularRendimento } from '@/utils/simulador'

describe('calcularRendimento', () => {
  it('aplica juros compostos mês a mês', () => {
    const { total, ganho } = calcularRendimento(2000, 12)
    expect(total).toBeCloseTo(2000 * Math.pow(1 + TAXA_MENSAL, 12), 6)
    expect(total).toBeCloseTo(2227.02, 2)
    expect(ganho).toBeCloseTo(227.02, 2)
  })

  it('não rende nada com zero meses', () => {
    expect(calcularRendimento(1500, 0)).toEqual({ total: 1500, ganho: 0 })
  })

  it('trata valores negativos e meses quebrados', () => {
    expect(calcularRendimento(-100, 3).total).toBe(0)
    expect(calcularRendimento(1000, 2.9).total).toBeCloseTo(1000 * Math.pow(1 + TAXA_MENSAL, 2), 6)
  })
})

describe('formatarReal', () => {
  it('formata em reais', () => {
    expect(formatarReal(2000).replace(/\s/g, ' ')).toBe('R$ 2.000,00')
  })
})
