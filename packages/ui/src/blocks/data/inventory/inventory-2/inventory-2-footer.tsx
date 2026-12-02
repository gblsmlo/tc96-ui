import { CheckCircleIcon, PencilSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import type { Inventory2Labels } from './types'

export interface Inventory2FooterProps {
  /** Number of records. */
  count: number
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: Inventory2Labels
  /** Called when the user discards the unsaved edits; the app clears `drafts`. */
  onDiscard?: () => void
  /** Called with the unsaved edits when the user saves; the app clears `drafts` when it is done. */
  onSave?: () => void
  /** A save is in flight; the save bar shows its pending state. */
  saving: boolean
}

/** Footer of `Inventory2`: the record count and the save bar actions. Renders what it gets. */
export function Inventory2Footer({
  count,
  labels,
  onDiscard,
  onSave,
  saving,
}: Readonly<Inventory2FooterProps>) {
  const idle = count === 0 || saving
  const Icon = count === 0 ? CheckCircleIcon : PencilSimpleIcon

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3"
      data-dirty={count > 0 || undefined}
      data-slot="inventory-2-footer"
    >
      <output
        aria-live="polite"
        className="inline-flex items-center gap-1.5 text-muted-foreground text-sm"
      >
        <Icon
          aria-hidden="true"
          className={
            count === 0
              ? 'size-4 text-success-foreground'
              : 'size-4 text-warning-foreground'
          }
        />
        {count === 0 ? labels.allSaved : labels.unsavedChanges(count)}
      </output>
      <div className="flex items-center gap-2">
        {onDiscard ? (
          <Button
            disabled={idle}
            onClick={onDiscard}
            size="sm"
            variant="outline"
          >
            {labels.discard}
          </Button>
        ) : null}
        {onSave ? (
          <Button
            disabled={count === 0}
            loading={saving}
            onClick={onSave}
            size="sm"
          >
            {labels.save}
          </Button>
        ) : null}
      </div>
    </div>
  )
}
