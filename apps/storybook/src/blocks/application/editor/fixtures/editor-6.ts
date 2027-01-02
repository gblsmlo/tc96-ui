import type { RichTextValue } from '@tc96/patterns'
import { gradientCover } from '../../../marketing/blog-section/fixtures/covers.ts'

export const blogAddress = '/blog/'
export const summaryLimit = 160
export const today = new Date(2027, 0, 11)

export const articleCategories = [
  { label: 'Gestão da clínica', value: 'management' },
  { label: 'Atendimento', value: 'care' },
  { label: 'Produto', value: 'product' },
]

export const article = {
  cover: gradientCover('#0f766e', '#2dd4bf', '#fde68a'),
  details: {
    category: 'care',
    date: '2027-01-14',
    slug: 'lembretes-que-reduzem-faltas',
    summary:
      'O que três clínicas mudaram nos lembretes de consulta para perder menos horários na agenda.',
    when: 'now',
  },
  title: 'Como lembretes simples reduzem as faltas na clínica',
}

export const articleBody: RichTextValue = [
  {
    children: [
      { text: 'Uma consulta perdida custa mais do que o horário vazio. ' },
      {
        bold: true,
        text: 'A boa notícia é que a maioria das faltas é esquecimento',
      },
      { text: ', e esquecimento tem solução.' },
    ],
    type: 'p',
  },
  { children: [{ text: 'Avise no momento certo' }], type: 'h2' },
  {
    children: [
      {
        text: 'Um aviso só, na véspera, chega tarde para quem precisa remarcar. Dois avisos curtos funcionam melhor:',
      },
    ],
    type: 'p',
  },
  {
    children: [
      {
        children: [
          {
            children: [
              { bold: true, text: 'Três dias antes' },
              { text: ', com a opção de remarcar.' },
            ],
            type: 'lic',
          },
        ],
        type: 'li',
      },
      {
        children: [
          {
            children: [
              { bold: true, text: 'Duas horas antes' },
              { text: ', com o endereço e o nome de quem atende.' },
            ],
            type: 'lic',
          },
        ],
        type: 'li',
      },
    ],
    type: 'ul',
  },
  {
    children: [
      {
        text: 'Quando o paciente consegue remarcar pela própria mensagem, ele avisa em vez de faltar.',
      },
    ],
    type: 'blockquote',
  },
  { children: [{ text: 'Escreva como uma pessoa' }], type: 'h2' },
  {
    children: [
      { text: 'Diga o nome do paciente, o dia e a hora, e pare aí. ' },
      { italic: true, text: 'Mensagem longa vira mensagem não lida.' },
    ],
    type: 'p',
  },
]
