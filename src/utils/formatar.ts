// Transforma um número em texto de dinheiro. Exemplo: 2000 vira "R$ 2.000,00"
export function formatarReal(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
