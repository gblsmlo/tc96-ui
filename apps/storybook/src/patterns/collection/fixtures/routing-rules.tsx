import {
  Collection,
  type CollectionAction,
  type CollectionCellProps,
  type CollectionProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { useState } from 'react'

interface Rule {
  readonly id: string
  readonly name: string
  readonly team: string
}

export const rulesView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 280 },
    { id: 'team', size: 180 },
  ],
  key: 'rules',
  labels: {
    columns: { name: 'Regra', team: 'Equipe' },
    sorts: { name: 'Regra' },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'name', type: collectionType<Rule>() },
  reorder: true,
  sorts: ['name'],
  texts: { title: 'Regras de roteamento' },
})

type RuleCellProps = CollectionCellProps<typeof rulesView>

function NameCell({ record }: RuleCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function TeamCell({ record }: RuleCellProps) {
  return <span className="truncate">{record.team}</span>
}

const rulesParts = defineCollectionParts(rulesView, {
  cells: { name: NameCell, team: TeamCell },
})

export const initialRules: readonly Rule[] = [
  { id: 'r1', name: 'Clientes enterprise', team: 'Contas-chave' },
  { id: 'r2', name: 'Pedidos de reembolso', team: 'Financeiro' },
  { id: 'r3', name: 'Falhas de integração', team: 'Engenharia' },
  { id: 'r4', name: 'Demais solicitações', team: 'Atendimento' },
]

function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items]
  const [item] = next.splice(from, 1)
  if (item !== undefined) next.splice(to, 0, item)
  return next
}

type RoutingRulesProps = CollectionProps<typeof rulesView>

export function RoutingRules(
  props: Omit<RoutingRulesProps, 'definition' | 'parts' | 'records'>,
) {
  const [rules, setRules] = useState(initialRules)
  const report = props.onAction
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={rulesView}
      onAction={
        report &&
        ((action: CollectionAction<typeof rulesView>) => {
          report(action)
          if (action.type === 'reorder') {
            setRules((current) =>
              moveItem(current, action.fromIndex, action.toIndex),
            )
          }
        })
      }
      parts={rulesParts}
      records={rules}
    />
  )
}
