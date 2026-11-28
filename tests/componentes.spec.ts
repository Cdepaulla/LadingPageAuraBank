import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ItemPergunta from '@/components/ItemPergunta.vue'
import Botao from '@/components/ui/Botao.vue'
import SecaoPerguntas from '@/sections/SecaoPerguntas.vue'
import SecaoSimulador from '@/sections/SecaoSimulador.vue'
import { gerarQrCodeIlustrativo } from '@/utils/qrCode'

describe('ItemPergunta', () => {
  it('mostra a resposta só quando aberta e avisa o leitor de tela', () => {
    const wrapper = mount(ItemPergunta, {
      props: { id: 'resposta-0', pergunta: 'Pergunta?', resposta: 'Resposta.', aberta: false },
    })
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(wrapper.get('p').attributes('style')).toContain('display: none')
  })

  it('emite "clicar" ao clicar', async () => {
    const wrapper = mount(ItemPergunta, {
      props: { id: 'resposta-0', pergunta: 'Pergunta?', resposta: 'Resposta.', aberta: true },
    })
    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('clicar')).toHaveLength(1)
  })
})

describe('SecaoPerguntas', () => {
  it('abre uma pergunta por vez', async () => {
    const wrapper = mount(SecaoPerguntas)
    const botoes = wrapper.findAll('button')
    expect(botoes[0].attributes('aria-expanded')).toBe('true')
    await botoes[2].trigger('click')
    expect(botoes[0].attributes('aria-expanded')).toBe('false')
    expect(botoes[2].attributes('aria-expanded')).toBe('true')
    await botoes[2].trigger('click')
    expect(botoes[2].attributes('aria-expanded')).toBe('false')
  })
})

describe('Botao', () => {
  it('vira link quando recebe "link"', () => {
    const wrapper = mount(Botao, { props: { link: '#abrir' }, slots: { default: 'Abrir conta' } })
    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.text()).toBe('Abrir conta')
  })

  it('é um botão comum sem link', () => {
    const wrapper = mount(Botao, { props: { cor: 'escuro' }, slots: { default: 'Ok' } })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.classes()).toContain('bg-ink')
  })
})

describe('SecaoSimulador', () => {
  it('recalcula o total ao mover o controle de prazo', async () => {
    const wrapper = mount(SecaoSimulador)
    const total = () => wrapper.get('[data-test="total"]').text().replace(/\s/g, ' ')
    expect(total()).toBe('R$ 2.227,02')
    await wrapper.get('#simulador-meses').setValue('1')
    expect(total()).toBe('R$ 2.018,00')
  })
})

describe('gerarQrCodeIlustrativo', () => {
  it('gera 21x21 com os três quadrados dos cantos', () => {
    const grade = gerarQrCodeIlustrativo()
    expect(grade).toHaveLength(21)
    expect(grade.every((linha) => linha.length === 21)).toBe(true)
    const cantos = [
      [0, 0],
      [0, 14],
      [14, 0],
    ]
    for (const [linha, coluna] of cantos) {
      expect(grade[linha][coluna]).toBe(true)
      expect(grade[linha + 3][coluna + 3]).toBe(true)
      expect(grade[linha + 1][coluna + 1]).toBe(false)
    }
  })
})
