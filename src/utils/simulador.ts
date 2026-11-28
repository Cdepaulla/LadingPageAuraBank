// Taxa ilustrativa da Caixinha Aura: 0,9% ao mês
export const TAXA_MENSAL = 0.009

// Calcula quanto o dinheiro rende com juros compostos.
// Fórmula: total = valor x (1 + taxa) ^ meses
export function calcularRendimento(valor: number, meses: number) {
  // Não deixa usar valor negativo nem mês quebrado
  if (valor < 0) {
    valor = 0
  }
  if (meses < 0) {
    meses = 0
  }
  meses = Math.floor(meses)

  const total = valor * Math.pow(1 + TAXA_MENSAL, meses)
  const ganho = total - valor

  return { total: total, ganho: ganho }
}
