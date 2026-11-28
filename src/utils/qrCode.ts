// Gera uma grade 21x21 com "cara" de QR Code (só para ilustrar, não dá para ler).
// true = quadradinho preto, false = quadradinho branco.

const TAMANHO = 21

// Verifica se a posição (linha, coluna) faz parte de um dos 3 quadrados grandes dos cantos.
// Retorna 'preto', 'branco' ou 'fora' (quando não está dentro do quadrado).
function quadradoDoCanto(linha: number, coluna: number, linhaInicio: number, colunaInicio: number) {
  const y = linha - linhaInicio
  const x = coluna - colunaInicio

  if (y < 0 || x < 0 || y > 6 || x > 6) {
    return 'fora'
  }
  // Borda do quadrado
  if (y === 0 || y === 6 || x === 0 || x === 6) {
    return 'preto'
  }
  // Miolo do quadrado
  if (y >= 2 && y <= 4 && x >= 2 && x <= 4) {
    return 'preto'
  }
  return 'branco'
}

export function gerarQrCodeIlustrativo(): boolean[][] {
  // Número "aleatório" sempre igual, para o desenho não mudar a cada recarga
  let semente = 67
  function numeroAleatorio() {
    semente = (semente * 1103515245 + 12345) % 2147483648
    return semente / 2147483648
  }

  const ultimoCanto = TAMANHO - 7
  const grade: boolean[][] = []

  for (let linha = 0; linha < TAMANHO; linha++) {
    const linhaDaGrade: boolean[] = []

    for (let coluna = 0; coluna < TAMANHO; coluna++) {
      let cantoResultado = quadradoDoCanto(linha, coluna, 0, 0)
      if (cantoResultado === 'fora') cantoResultado = quadradoDoCanto(linha, coluna, 0, ultimoCanto)
      if (cantoResultado === 'fora') cantoResultado = quadradoDoCanto(linha, coluna, ultimoCanto, 0)

      let preto = false

      if (cantoResultado === 'preto') {
        preto = true
      } else if (cantoResultado === 'branco') {
        preto = false
      } else {
        // Espaço em branco em volta dos quadrados dos cantos
        const pertoDoCantoSuperiorEsquerdo = linha <= 7 && coluna <= 7
        const pertoDoCantoSuperiorDireito = linha <= 7 && coluna >= ultimoCanto - 1
        const pertoDoCantoInferiorEsquerdo = linha >= ultimoCanto - 1 && coluna <= 7

        if (pertoDoCantoSuperiorEsquerdo || pertoDoCantoSuperiorDireito || pertoDoCantoInferiorEsquerdo) {
          preto = false
        } else if (linha === 6) {
          preto = coluna % 2 === 0
        } else if (coluna === 6) {
          preto = linha % 2 === 0
        } else {
          preto = numeroAleatorio() > 0.52
        }
      }

      linhaDaGrade.push(preto)
    }

    grade.push(linhaDaGrade)
  }

  return grade
}
