import {
  type BudgetMonth,
  budgetLineOf,
  Finance10,
  type Finance10Props,
} from '@tc96/blocks/data/finance/finance-10'
import { ToastProvider } from '@tc96/primitives/toast'
import { useState } from 'react'
import type { CollectionScreenAction } from '../../shared/collection-resource.ts'
import { useCollectionScreen } from '../../shared/collection-screen.tsx'
import { type BudgetDrafts, budgetResource } from './finance-10-api.ts'

interface Draft {
  /** The planned amount typed. */
  readonly cents: number
  /** The planned amount stored when it was typed. */
  readonly saved: number
}

/** Keeps the edited planned amounts on the screen until the person saves or discards them together. */
export function BudgetScreen({
  onAction,
  onStateChange,
}: Pick<Finance10Props, 'onAction' | 'onStateChange'>) {
  const { blockProps, dialogs, send } = useCollectionScreen(budgetResource)
  const [drafts, setDrafts] = useState<Readonly<Record<string, Draft>>>({})
  const [saving, setSaving] = useState(false)
  const { month, records, ...rest } = blockProps as typeof blockProps & {
    month?: BudgetMonth
  }

  const draftEdit = (id: string, cents: number) => {
    const saved =
      drafts[id]?.saved ?? records.find((item) => item.id === id)?.plannedCents
    const { [id]: _previous, ...others } = drafts
    setDrafts(
      saved === undefined || saved === cents
        ? others
        : { ...others, [id]: { cents, saved } },
    )
  }

  /** Sends what changes the stored lines and, once the server took it, drops the drafts it replaced. */
  const sendAll = async (action: CollectionScreenAction) => {
    setSaving(true)
    if (await send(action)) setDrafts({})
    setSaving(false)
  }

  const typed: BudgetDrafts = Object.fromEntries(
    Object.entries(drafts).map(([id, { cents }]) => [id, cents]),
  )

  const drafted = Object.values(drafts).reduce(
    (sum, { cents, saved }) => sum + cents - saved,
    0,
  )

  return (
    <ToastProvider>
      <Finance10
        {...(rest as unknown as Finance10Props)}
        locale="pt-BR"
        month={
          month && { ...month, plannedCents: month.plannedCents + drafted }
        }
        onAction={(action) => {
          onAction?.(action)
          if (action.type === 'edit') draftEdit(action.id, action.value)
          else if (action.type === 'event' && action.event === 'discard')
            setDrafts({})
          else if (action.type === 'event' && action.event === 'save')
            void sendAll({ ...action, payload: typed })
          else if (action.type === 'event' && action.event === 'copyPrevious')
            void sendAll(action)
          else rest.onAction(action as CollectionScreenAction)
        }}
        onStateChange={(next, change) => {
          rest.onStateChange(next, change)
          onStateChange?.(next, change)
        }}
        records={records.map((item) =>
          budgetLineOf(item, drafts[item.id]?.cents),
        )}
        saving={saving}
        unsavedCount={Object.keys(drafts).length}
      />
      {dialogs}
    </ToastProvider>
  )
}
