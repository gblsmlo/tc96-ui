import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionStateOf,
  collectionType,
  defineCollection,
  defineCollectionParts,
  initialCollectionState,
} from '@tc96/patterns'
import { useMemo, useState } from 'react'

interface Member {
  readonly id: string
  readonly name: string
  readonly role: string
}

export const membersView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 260 },
    { id: 'role', size: 200 },
  ],
  density: true,
  key: 'members',
  labels: { columns: { name: 'Pessoa', role: 'Cargo' } },
  layouts: { datatable: true },
  pageSizes: [10, 20, 50],
  pagination: true,
  record: { key: 'id', label: 'name', type: collectionType<Member>() },
  savePreference: true,
  texts: { title: 'Equipe' },
})

type MemberCellProps = CollectionCellProps<typeof membersView>

function NameCell({ record }: MemberCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function RoleCell({ record }: MemberCellProps) {
  return <span className="truncate">{record.role}</span>
}

const membersParts = defineCollectionParts(membersView, {
  cells: { name: NameCell, role: RoleCell },
})

const roles = ['Design', 'Engenharia', 'Produto'] as const

const memberRows: readonly Member[] = Array.from(
  { length: 45 },
  (_, index) => ({
    id: `m${index + 1}`,
    name: `Pessoa ${String(index + 1).padStart(2, '0')}`,
    role: roles[index % roles.length] ?? 'Design',
  }),
)

type MembersState = CollectionStateOf<typeof membersView>

type MembersProps = CollectionProps<typeof membersView>

export function Members({
  defaultState,
  onStateChange,
  ...props
}: Omit<
  MembersProps,
  'definition' | 'pageCount' | 'parts' | 'records' | 'state' | 'total'
>) {
  const [state, setState] = useState<MembersState>(() => ({
    ...initialCollectionState(membersView),
    ...defaultState,
  }))
  const first = (state.page - 1) * state.pageSize
  const records = useMemo(
    () => memberRows.slice(first, first + state.pageSize),
    [first, state.pageSize],
  )
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={membersView}
      onStateChange={(next, change) => {
        setState(next)
        onStateChange?.(next, change)
      }}
      pageCount={Math.ceil(memberRows.length / state.pageSize)}
      parts={membersParts}
      records={records}
      state={state}
      total={memberRows.length}
    />
  )
}
