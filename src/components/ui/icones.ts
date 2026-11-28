// Desenho (caminho SVG) de cada ícone. Todos usam viewBox 24x24, os mesmos do Figma.

export type NomeIcone =
  | 'check'
  | 'raio'
  | 'dinheiro'
  | 'grafico'
  | 'escudo'
  | 'banco'
  | 'cartao'
  | 'pix'
  | 'cadeado'
  | 'biometria'
  | 'escudoCheck'
  | 'sino'
  | 'olho'
  | 'chat'
  | 'mais'
  | 'menos'
  | 'instagram'
  | 'linkedin'
  | 'youtube'
  | 'x'

export const icones: Record<NomeIcone, string> = {
  check: 'M5 12l4 4 10-10',
  raio: 'M13 2L3 14h8l-1 8 10-12h-8l1-8z',
  dinheiro: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  grafico: 'M3 17l6-6 4 4 8-8M14 7h7v7',
  escudo: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  banco: 'M3 10l9-6 9 6M5 10v9h14v-9M9 19v-5h6v5',
  cartao: 'M3 6h18v12H3zM3 10h18M7 15h3',
  pix: 'M12 3l9 9-9 9-9-9 9-9z',
  cadeado: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  biometria: 'M12 11v4M8 8a6 6 0 0 1 8 0M5 5a10 10 0 0 1 14 0M9 15c0 3 1 5 3 6',
  escudoCheck: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  sino: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  olho: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  mais: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
  linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  youtube: 'M22 8s0-3-3-3H5C2 5 2 8 2 8v8s0 3 3 3h14c3 0 3-3 3-3zM10 9l5 3-5 3z',
  x: 'M4 4l16 16M20 4L4 20',
}
