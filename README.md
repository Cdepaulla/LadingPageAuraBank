# Aura Bank — Landing Page

Landing page de um **banco digital fictício**, feita para portfólio: do design no Figma ao código em Vue 3.

**Ver online:** https://aura-bank-landing.vercel.app

**Design no Figma:** https://www.figma.com/design/T2ZyfRfNqQ7JdnOfBgP9B2/Untitled?node-id=0-1

> Projeto fictício. A Aura Bank não é uma instituição financeira real.

## Destaques

- **Cartão que desce com a rolagem** e encaixa na seção do cartão, onde passa a girar em 3D (composable `useScrollCard`).
- **Inclinação 3D com o mouse** e reflexo de luz no cartão do topo (`useTilt`).
- **Simulador de rendimento** com juros compostos, coberto por testes (`calcularRendimento`).
- **Responsivo, mobile-first**: no celular as seções viram uma coluna e o cartão fica parado.
- **Acessível**: HTML semântico, `aria-expanded` no FAQ, rótulos nos campos, foco visível e respeito a `prefers-reduced-motion`.

## Stack

- [Vue 3](https://vuejs.org/) com Composition API e `<script setup lang="ts">`
- TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/), com os tokens da Aura em `src/style.css`
- [Vitest](https://vitest.dev/) e Vue Test Utils

## Rodando

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run test     # testes
npm run build    # build de produção (com checagem de tipos)
```

## Estrutura

```
src/
├─ components/
│  ├─ ui/         Botao, Icone, TituloSecao
│  ├─ cards/      CardBeneficio, CardProduto, CardPasso, CardPlano, ItemSeguranca
│  ├─ CartaoCredito.vue
│  └─ ItemPergunta.vue
├─ sections/      Cabecalho, SecaoInicio, SecaoBeneficios, SecaoProdutos, SecaoCartao, SecaoPlanos,
│                 SecaoSimulador, SecaoPassos, SecaoSeguranca, SecaoPerguntas, SecaoChamada, Rodape
├─ composables/   useScrollCard, useTilt, useMediaQuery, cardFlight (cartão flutuante)
├─ data/          conteudo.ts: textos e listas da página
├─ utils/         formatarReal, calcularRendimento, QR Code ilustrativo
└─ assets/        logo e cartão exportados do Figma
tests/            simulador, FAQ, botão e QR Code
```

## Design

Design system (cores, tipografia, componentes) e telas desktop e mobile feitos no Figma.

---

Design e desenvolvimento por **Caio Pereira de Paula** · [caiodepaula.com.br](https://www.caiodepaula.com.br)
