import type {
  RecordGroupLead2Entry,
  RecordGroupLead2Labels,
} from '@tc96/ui/blocks/application/record-group/lead/record-group-lead-2'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const leadLabels: Partial<RecordGroupLead2Labels> = {
  ...shellLabels,
  add: 'Novo lead',
  empty: 'Nenhum lead ainda',
  loading: 'Carregando leads',
  status: { lost: 'Perdido', open: 'Aberto', won: 'Ganho' },
  title: 'Leads',
}

export const leads: readonly RecordGroupLead2Entry[] = [
  {
    href: '#lead-labor',
    id: 'labor',
    name: 'Ação trabalhista, rescisão indireta',
    owner: 'Ana Souza',
    stage: 'Proposta enviada',
    status: 'open',
  },
  {
    href: '#lead-contract',
    id: 'contract',
    name: 'Revisão de contrato de aluguel',
    owner: 'Gabriel Melo',
    stage: 'Fechamento',
    status: 'won',
  },
  {
    href: '#lead-divorce',
    id: 'divorce',
    name: 'Divórcio consensual',
    owner: 'Ana Souza',
    stage: 'Qualificação',
    status: 'lost',
  },
]

const leadCreatedAt: Record<string, string> = {
  contract: '2026-08-14',
  divorce: '2026-06-02',
  labor: '2026-11-03',
}

export const leadStatusOf = (lead: RecordGroupLead2Entry) => lead.status

export const leadFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os status',
    id: 'status',
    label: propertyLabels.status,
    options: [
      { label: 'Aberto', value: 'open' },
      { label: 'Ganho', value: 'won' },
      { label: 'Perdido', value: 'lost' },
    ],
  },
]

export const leadSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'recent' },
  { label: 'Nome', value: 'name' },
]

export const compareLeads = (
  a: RecordGroupLead2Entry,
  b: RecordGroupLead2Entry,
  sort: string,
) =>
  sort === 'name'
    ? a.name.localeCompare(b.name, 'pt-BR')
    : (leadCreatedAt[b.id] ?? '').localeCompare(leadCreatedAt[a.id] ?? '')
