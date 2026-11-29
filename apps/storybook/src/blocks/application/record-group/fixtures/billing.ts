import type {
  RecordGroupFinance1CatalogLabels,
  RecordGroupFinance1LabelsOverride,
  RecordGroupFinance1Record,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-1'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { shellLabels } from './shell.tsx'

export const billingTimeZone = 'UTC'

export const billingIssuedAt = '2026-10-09T12:00:00.000Z'

export const initialBilling: RecordGroupFinance1Record = {
  dueAt: '2026-10-10T12:00:00.000Z',
  issuedAt: null,
  method: null,
}

export const billingCatalogLabels: RecordGroupFinance1CatalogLabels = {
  method: { boleto: 'Boleto', card: 'Cartão', pix: 'Pix' },
}

export const billingLabels: RecordGroupFinance1LabelsOverride = {
  ...shellLabels,
  date: ptBRPropertyLabels.date,
  empty: 'Nenhuma cobrança ainda',
  fields: { dueAt: 'Vencimento', issuedAt: 'Emissão', method: 'Meio' },
  issue: 'Emitir cobrança',
  issuedOn: (date) => `Emitida em ${date}`,
  loading: 'Carregando cobrança',
  noMethod: 'Sem meio',
  notIssued: 'Não emitida',
  reissue: 'Emitir segunda via',
  select: ptBRPropertyLabels.select,
  title: 'Cobrança',
}
