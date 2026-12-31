import {
  ClockIcon,
  type Icon,
  SlidersHorizontalIcon,
  TagIcon,
  UsersIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import { support2Texts } from '@tc96/locales/pt-BR/blocks/data/support'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface RoutingRule {
  condition: string
  description: string
  effect: string
  enabled: boolean
  icon: Icon
  id: string
  matches: number
  name: string
  openable?: boolean
  position: number
  scope: string
}

export const routingCollection = defineCollection({
  key: 'support-rules',
  record: {
    type: collectionType<RoutingRule>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  reorder: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  density: true,
  defaults: { pageSize: 20 },
  columns: [
    { id: 'rank', size: 56, loading: 'text' },
    { id: 'rule', size: 280, loading: 'title' },
    { id: 'scope', size: 130, loading: 'badge' },
    { id: 'condition', size: 200, loading: 'text' },
    { id: 'effect', size: 200, loading: 'text' },
    { id: 'matches', size: 150, loading: 'text' },
    { id: 'enabled', size: 100, loading: 'control' },
  ],
  edits: ['enabled'],
  labels: support2Texts.labels,
  texts: support2Texts.texts,
})

export const routingRules: CollectionRules<RoutingRule> = {
  definition: routingCollection,
}

/** The rules after one is dropped over another, each with its new place in the evaluation order. */
export function moveRule(
  list: readonly RoutingRule[],
  id: string,
  overId: string,
): readonly RoutingRule[] {
  const moved = list.find((rule) => rule.id === id)
  if (!moved) return list
  const to = list.findIndex((rule) => rule.id === overId)
  const next = list.filter((rule) => rule !== moved)
  next.splice(to, 0, moved)
  return next.map((rule, index) => ({ ...rule, position: index + 1 }))
}

export const routing: readonly RoutingRule[] = [
  {
    condition: 'Prioridade é Urgente',
    description: 'Chamados de alta prioridade',
    effect: 'Atribuir ao Nível 2',
    enabled: true,
    icon: WarningIcon,
    id: 'rule-urgent',
    matches: 148,
    name: 'Escalonamento urgente',
    position: 1,
    scope: vocabulary.property.priority,
  },
  {
    condition: 'Plano é Enterprise',
    description: 'Contas de maior porte',
    effect: 'Encaminhar para Sucesso',
    enabled: true,
    icon: UsersIcon,
    id: 'rule-enterprise',
    matches: 92,
    name: 'Clientes enterprise',
    position: 2,
    scope: 'Conta',
  },
  {
    condition: 'Assunto é Cobrança',
    description: 'Pagamentos e notas fiscais',
    effect: 'Adicionar etiqueta Cobrança',
    enabled: true,
    icon: TagIcon,
    id: 'rule-billing',
    matches: 311,
    name: 'Assuntos de cobrança',
    position: 3,
    scope: 'Assunto',
  },
  {
    condition: 'Horário fora do expediente',
    description: 'Fora do horário comercial',
    effect: 'Avisar o plantão',
    enabled: true,
    icon: ClockIcon,
    id: 'rule-after-hours',
    matches: 44,
    name: 'Fora do expediente',
    position: 4,
    scope: 'Agenda',
  },
  {
    condition: 'Domínio é noreply',
    description: 'Envios automáticos',
    effect: 'Pular atribuição',
    enabled: false,
    icon: SlidersHorizontalIcon,
    id: 'rule-bulk',
    matches: 620,
    name: 'Remetentes em massa',
    position: 5,
    scope: 'Remetente',
  },
  {
    condition: 'Pontuação abaixo de 20',
    description: 'Provável spam',
    effect: 'Mover para spam',
    enabled: false,
    icon: WarningIcon,
    id: 'rule-low-signal',
    matches: 38,
    name: 'Sinal fraco',
    position: 6,
    scope: 'Risco',
  },
  {
    condition: 'Assunto é Reembolso',
    description: 'Pedidos de devolução',
    effect: 'Escalar para Financeiro',
    enabled: true,
    icon: TagIcon,
    id: 'rule-refund',
    matches: 27,
    name: 'Pedidos de reembolso',
    position: 7,
    scope: 'Financeiro',
  },
]
