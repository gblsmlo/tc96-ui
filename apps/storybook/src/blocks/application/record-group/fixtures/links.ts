import {
  createRecordGroupDocuments3Catalog,
  type RecordGroupDocuments3Labels,
  type RecordGroupDocuments3Link,
} from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-3'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const installmentCatalog = createRecordGroupDocuments3Catalog({
  status: { overdue: 'Vencida', paid: 'Paga', pending: 'A vencer' },
})

export const installmentLinks: readonly RecordGroupDocuments3Link[] = [
  {
    href: '#/lancamentos/parcela-1',
    id: 'parcela-1',
    kind: 'record',
    label: 'Parcela 1',
    meta: '10 set',
    status: 'paid',
  },
  {
    href: '#/lancamentos/parcela-2',
    id: 'parcela-2',
    kind: 'record',
    label: 'Parcela 2',
    meta: '10 out',
    status: 'overdue',
  },
  {
    href: '#/lancamentos/parcela-3',
    id: 'parcela-3',
    kind: 'record',
    label: 'Parcela 3',
    meta: '10 nov',
    status: 'pending',
  },
]

export const documentLinks: readonly RecordGroupDocuments3Link[] = [
  {
    href: '#/documentos/contrato-assinado.pdf',
    id: 'contrato-assinado',
    kind: 'file',
    label: 'contrato-assinado.pdf',
    meta: 'PDF · 12 ago',
  },
]

export const installmentLabels: Partial<RecordGroupDocuments3Labels> = {
  ...shellLabels,
  add: 'Adicionar parcela',
  empty: 'Nenhuma parcela ainda',
  loading: 'Carregando parcelas',
  title: 'Parcelas',
}

export const documentLabels: Partial<RecordGroupDocuments3Labels> = {
  ...shellLabels,
  empty: 'Nenhum documento assinado ainda',
  loading: 'Carregando documento',
  title: 'Documento',
}

export const installmentStatusOf = (link: RecordGroupDocuments3Link) =>
  link.status ?? ''

export const installmentFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os status',
    id: 'status',
    label: propertyLabels.status,
    options: [
      { label: 'Paga', value: 'paid' },
      { label: 'Vencida', value: 'overdue' },
      { label: 'A vencer', value: 'pending' },
    ],
  },
]

export const installmentSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Vencimento', value: 'due' },
  { label: 'Nome (Z-A)', value: 'name-desc' },
]

export const compareInstallments = (
  a: RecordGroupDocuments3Link,
  b: RecordGroupDocuments3Link,
  sort: string,
) => (sort === 'name-desc' ? b.label.localeCompare(a.label) : 0)
