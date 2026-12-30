import type { RecordSingleDocument1Props } from '@tc96/blocks/records/record-single'
import { fn } from 'storybook/test'
import { richTextEditorPtBr } from '../../../../patterns/rich-text-editor/fixtures/rich-text-editor-texts.ts'
import {
  bruno,
  marina,
  options,
  owners,
} from '../../shared/record-single/record-single-data.ts'

export const noteActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const noteActivities: NonNullable<
  RecordSingleDocument1Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T11:40:00.000Z',
    body: 'Incluí a pergunta sobre o cancelamento.',
    id: 'question',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-17T20:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou a nota',
  },
]

const paragraph = (text: string) => ({ children: [{ text }], type: 'p' })

const bullets = (items: readonly string[]) => ({
  children: items.map((text) => ({
    children: [{ children: [{ text }], type: 'lic' }],
    type: 'li',
  })),
  type: 'ul',
})

export const note = {
  moreActions: [
    {
      destructive: true,
      icon: 'delete',
      id: 'delete',
      label: 'Excluir nota',
    },
  ],
  notes: {
    ...richTextEditorPtBr,
    'aria-label': 'Conteúdo da nota',
    defaultValue: [
      paragraph(
        'O banco diz que Helena aceitou o seguro por telefone. Ela lembra da ligação, mas não de ter aceitado.',
      ),
      { children: [{ text: 'O que perguntar na reunião' }], type: 'h2' },
      bullets([
        'Quando foi a ligação e quem ligou',
        'Se ela pediu o cancelamento, e por qual canal',
        'Se a cobrança aparece na fatura de outubro',
      ]),
      { children: [{ text: 'O que pedir ao banco' }], type: 'h2' },
      paragraph(
        'A gravação da ligação. Sem ela, o contrato não prova que Helena aceitou.',
      ),
    ],
    onFocusChange: fn(),
    onValueChange: fn(),
    placeholder: "Escreva a nota ou digite '/' para blocos",
  },
  properties: {
    createdAt: '2026-11-17T20:00:00.000Z',
    owner: 'marina',
    pinned: true,
    tags: ['Consumidor'],
    updatedAt: '2026-11-18T11:40:00.000Z',
    visibility: 'shared',
  },
  propertyOptions: {
    owner: owners,
    tags: options(['Consumidor', 'Banco']),
  },
  title: 'Perguntas para a reunião com Helena',
} satisfies RecordSingleDocument1Props
