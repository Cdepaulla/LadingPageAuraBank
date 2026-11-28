// Todos os textos e listas que aparecem na página ficam aqui.
import type { NomeIcone } from '@/components/ui/icones'

export interface Recurso {
  icone: NomeIcone
  titulo: string
  texto: string
}

export interface LinhaPlano {
  nome: string
  valor: string
}

export interface Plano {
  nome: string
  descricao: string
  destaque: boolean
  textoBotao: string
  linhas: LinhaPlano[]
}

export interface Passo {
  titulo: string
  texto: string
}

export interface Pergunta {
  pergunta: string
  resposta: string
}

export interface ColunaRodape {
  titulo: string
  links: string[]
}

export interface RedeSocial {
  icone: NomeIcone
  nome: string
}

export const linksMenu = [
  { nome: 'Conta', link: '#conta' },
  { nome: 'Cartão', link: '#cartao' },
  { nome: 'Investimentos', link: '#investir' },
  { nome: 'Ajuda', link: '#faq' },
]

export const destaquesInicio = ['Sem anuidade', 'Pix ilimitado', 'Abertura em minutos']

export const beneficios: Recurso[] = [
  { icone: 'raio', titulo: 'Pix sem limite', texto: 'Envie e receba na hora, quantas vezes quiser, sem pagar nada.' },
  { icone: 'dinheiro', titulo: 'Zero tarifas', texto: 'Sem taxa de manutenção, sem tarifa escondida. O que é seu fica com você.' },
  { icone: 'grafico', titulo: 'Rende todo dia', texto: 'Seu saldo rende automaticamente desde o primeiro real guardado.' },
  { icone: 'escudo', titulo: 'Segurança total', texto: 'Biometria, alertas em tempo real e bloqueio do cartão pelo app.' },
]

export const produtos: Recurso[] = [
  { icone: 'banco', titulo: 'Conta digital', texto: 'Conta gratuita com Pix ilimitado, boletos e transferências sem tarifa.' },
  { icone: 'cartao', titulo: 'Cartão Aura', texto: 'Crédito e débito sem anuidade, com cashback e cartão virtual.' },
  { icone: 'pix', titulo: 'Pix', texto: 'Envie, receba, agende e pague com QR Code em segundos.' },
  { icone: 'dinheiro', titulo: 'Empréstimo', texto: 'Crédito pessoal com taxas claras e parcelas que cabem no bolso.' },
  { icone: 'grafico', titulo: 'Investimentos', texto: 'Caixinhas, CDB e Tesouro Direto direto pelo app.' },
  { icone: 'escudo', titulo: 'Seguros', texto: 'Proteção para celular, viagem e vida, contratada em minutos.' },
]

export const vantagensCartao = [
  'Cashback de até 1% em todas as compras',
  'Bloqueio e desbloqueio na hora pelo app',
  'Cartão virtual com CVV dinâmico',
]

export const planos: Plano[] = [
  {
    nome: 'Aura',
    descricao: 'O essencial para o dia a dia, sem pagar nada por isso.',
    destaque: false,
    textoBotao: 'Pedir cartão Aura',
    linhas: [
      { nome: 'Anuidade', valor: 'Grátis' },
      { nome: 'Cashback', valor: '0,5%' },
      { nome: 'Cartão virtual', valor: 'Incluso' },
      { nome: 'Salas VIP em aeroportos', valor: '—' },
      { nome: 'Seguro viagem', valor: '—' },
      { nome: 'Atendimento', valor: 'Chat 24h' },
    ],
  },
  {
    nome: 'Aura Black',
    descricao: 'Benefícios premium para quem viaja e usa mais o cartão.',
    destaque: true,
    textoBotao: 'Quero o Aura Black',
    linhas: [
      { nome: 'Anuidade', valor: 'Grátis com R$ [X] em gastos/mês' },
      { nome: 'Cashback', valor: '1%' },
      { nome: 'Cartão virtual', valor: 'Incluso' },
      { nome: 'Salas VIP em aeroportos', valor: '[X] acessos por ano' },
      { nome: 'Seguro viagem', valor: 'Incluso' },
      { nome: 'Atendimento', valor: 'Exclusivo 24h' },
    ],
  },
]

export const passos: Passo[] = [
  { titulo: 'Baixe o app', texto: 'Disponível para iPhone e Android.' },
  { titulo: 'Envie seus dados', texto: 'Uma selfie e um documento com foto. Simples assim.' },
  { titulo: 'Comece a usar', texto: 'Conta aprovada, cartão virtual liberado na hora.' },
]

export const itensSeguranca: Recurso[] = [
  { icone: 'cadeado', titulo: 'Criptografia de ponta a ponta', texto: 'Seus dados trafegam protegidos em todas as operações.' },
  { icone: 'biometria', titulo: 'Login por biometria', texto: 'Digital ou reconhecimento facial para entrar no app.' },
  { icone: 'escudoCheck', titulo: 'Bloqueio na hora', texto: 'Perdeu o cartão? Bloqueie e desbloqueie em um toque.' },
  { icone: 'sino', titulo: 'Alertas em tempo real', texto: 'Notificação a cada compra, Pix ou login em novo aparelho.' },
  { icone: 'olho', titulo: 'Privacidade e LGPD', texto: 'Você controla como seus dados são usados.' },
  { icone: 'chat', titulo: 'Atendimento 24h', texto: 'Chat no app e telefone, todos os dias.' },
]

export const perguntas: Pergunta[] = [
  { pergunta: 'A conta é realmente gratuita?', resposta: 'Sim. Abertura, manutenção, Pix e transferências não têm tarifa.' },
  {
    pergunta: 'Quanto tempo leva para abrir a conta?',
    resposta: 'Você envia seus documentos pelo app e recebe a resposta em poucos minutos.',
  },
  { pergunta: 'O cartão tem anuidade?', resposta: 'Não. O Cartão Aura é sem anuidade, com função crédito e débito.' },
  {
    pergunta: 'Meu dinheiro fica protegido?',
    resposta: 'Sim. O app tem login por biometria, alertas em tempo real e bloqueio do cartão na hora.',
  },
]

export const colunasRodape: ColunaRodape[] = [
  { titulo: 'Produtos', links: ['Conta digital', 'Cartão Aura', 'Pix', 'Investimentos'] },
  { titulo: 'Institucional', links: ['Sobre a Aura', 'Carreiras', 'Imprensa', 'Relação com investidores'] },
  { titulo: 'Ajuda', links: ['Central de Ajuda', 'Segurança', 'Taxas e tarifas', 'Acessibilidade'] },
]

export const redesSociais: RedeSocial[] = [
  { icone: 'instagram', nome: 'Instagram da Aura' },
  { icone: 'linkedin', nome: 'LinkedIn da Aura' },
  { icone: 'youtube', nome: 'YouTube da Aura' },
  { icone: 'x', nome: 'X da Aura' },
]

export const atendimento = [
  { nome: 'SAC 24h', telefone: '0800 [000 0000]' },
  { nome: 'Ouvidoria', telefone: '0800 [000 0000]' },
  { nome: 'Deficiência auditiva ou de fala', telefone: '0800 [000 0000]' },
]

export const linksLegais = ['Política de Privacidade', 'Termos de Uso', 'Política de Cookies', 'Segurança']
