import {
  CheckCircleIcon,
  CopyIcon,
  PencilSimpleIcon,
} from '@phosphor-icons/react'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar-button'
import type { finance10Definition } from './finance-10-definition'
import type { Finance10PartsOptions } from './types'

type Finance10SlotProps = CollectionSlotProps<
  typeof finance10Definition,
  Finance10PartsOptions
>

/** Copy last month at the end of the toolbar (`slots.toolbarEnd`): reports the `copyPrevious` event, and is disabled while the lines load or a save is in flight. */
export function BudgetCopyButton({
  options,
  pending,
  report,
  texts,
}: Finance10SlotProps) {
  return (
    <DataCollectionToolbarButton
      disabled={pending || options.saving}
      onClick={() =>
        report({ event: 'copyPrevious', payload: null, type: 'event' })
      }
    >
      <CopyIcon aria-hidden="true" />
      <span className="max-sm:sr-only">{texts.copyPrevious}</span>
    </DataCollectionToolbarButton>
  )
}

/** The save bar below the lines (`slots.footer`), drawn only when `options.unsavedCount` is set: the unsaved count, Discard and Save changes, which report the `discard` and `save` events. */
export function BudgetSaveBar({ options, report, texts }: Finance10SlotProps) {
  const { saving, unsavedCount: count } = options
  if (count === undefined) return null
  const Icon = count === 0 ? CheckCircleIcon : PencilSimpleIcon
  const unsaved =
    count === 1 ? texts.unsavedChanges.one : texts.unsavedChanges.other

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3"
      data-dirty={count > 0 || undefined}
      data-slot="budget-footer"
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
        {count === 0
          ? texts.allSaved
          : unsaved.replace('{count}', String(count))}
      </output>
      <div className="flex items-center gap-2">
        <Button
          disabled={count === 0 || saving}
          onClick={() =>
            report({ event: 'discard', payload: null, type: 'event' })
          }
          size="sm"
          variant="outline"
        >
          {texts.discard}
        </Button>
        <Button
          disabled={count === 0}
          loading={saving}
          onClick={() =>
            report({ event: 'save', payload: null, type: 'event' })
          }
          size="sm"
        >
          {texts.save}
        </Button>
      </div>
    </div>
  )
}
