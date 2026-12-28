import type {
  RecordSingleFinance2Labels,
  RecordSingleFinance2Props,
} from '@tc96/blocks/records/record-single-finance/record-single-finance-2'
import { fn } from 'storybook/test'
import { richTextEditorPtBr } from '../../../../patterns/rich-text-editor/fixtures/rich-text-editor-texts.ts'
import {
  options,
  owners,
} from '../../shared/record-single/record-single-data.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const financeSeenAt = '2026-11-18T10:00:00.000Z'

export const contractNumber = '2026/031'

export const contractLink = {
  href: '/contratos/2026-031',
  id: 'contract-2026-031',
  title: `Contrato ${contractNumber}`,
}

export const clientItems = [
  {
    href: '/pessoas/helena-siqueira',
    id: 'helena-siqueira',
    title: 'Helena Siqueira',
  },
  {
    href: 'mailto:helena@exemplo.com.br',
    icon: 'email',
    id: 'email',
    title: 'helena@exemplo.com.br',
  },
  {
    href: 'tel:+551155550142',
    icon: 'phone',
    id: 'phone',
    title: '+55 11 5555 0142',
  },
]

export const caseItem = {
  href: '/processos/cobranca-indevida',
  id: 'cobranca-indevida',
  text: 'Réplica',
  title: 'Indenização por cobrança indevida em cartão',
}

export const recordInfo = {
  createdAt: '2026-08-03T12:00:00.000Z',
  createdBy: 'Marina Costa',
  updatedAt: '2026-11-18T13:10:00.000Z',
}

export const copyLink = {
  icon: 'link',
  id: 'copy-link',
  label: 'Copiar link',
} as const

export const propertyOptions = {
  account: options(['Itaú PJ', 'Banco do Brasil', 'Caixa do escritório']),
  category: options(['Honorários', 'Reembolsos']),
  costCenter: options(['Consumidor', 'Trabalhista']),
  owner: owners,
}

export const amountFormat = { currency: 'BRL', locale: 'pt-BR' } as const

export const financeLabels: RecordSingleFinance2Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
}

export const financeTexts = {
  ...emailActivityTexts,
  'Choose a case or lawsuit': 'Escolher um caso ou processo',
  'Choose a client': 'Escolher um cliente',
  'Loading case or lawsuit': 'Carregando caso ou processo',
  'Loading client': 'Carregando cliente',
  'No linked case or lawsuit': 'Nenhum caso ou processo vinculado',
  'No linked client': 'Nenhum cliente vinculado',
}

export const financeNotes = (
  children: readonly { readonly bold?: boolean; readonly text: string }[],
): NonNullable<RecordSingleFinance2Props['notes']> => ({
  ...richTextEditorPtBr,
  'aria-label': 'Anotações',
  defaultValue: [{ children: [...children], type: 'p' }],
  onValueChange: fn(),
  placeholder: "Escreva sobre este registro ou digite '/' para blocos",
})
