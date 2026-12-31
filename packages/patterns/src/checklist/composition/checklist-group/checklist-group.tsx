'use client'

import { resolveTimeZone } from '@tc96/core/helpers/date'
import { cn } from '@tc96/utils'
import { type ReactElement, useEffect, useRef, useState } from 'react'
import { ChecklistRecordGroup } from '../../components/checklist-record-group'
import { ChecklistTrigger } from '../../components/checklist-trigger'
import { checklistFilterNarrows } from '../../lib/filter'
import { defaultChecklistLabels } from '../../lib/labels'
import { CHECKLIST_ROOT_CLASSNAME } from '../../lib/variants'
import type { ChecklistGroupProps } from '../../types/index'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

/** A controlled checklist inside a collapsible `RecordGroup`, whose header shows the title, the progress count, `actions`, the `filter` and a `+` that opens and focuses the draft row. With `emptyState="add-button"` an empty list shows only an add button. The consumer owns the items, the draft title and every change: the pattern never fetches, persists or reorders. */
export function ChecklistGroup({
  actions,
  addLabel: addLabelProp,
  ariaLabel,
  authorOptions = [],
  chevron,
  className,
  creating = false,
  density = 'md',
  emptyState = 'draft',
  feedback,
  filter,
  items,
  labels: labelsProp,
  locale: localeProp,
  newItemPlaceholder,
  newItemTitle,
  onCreate,
  onItemClick,
  onItemAuthorChange,
  onItemCompletionChange,
  onItemDelete,
  onItemDueDateChange,
  onItemMove,
  onItemRename,
  onNewItemTitleChange,
  readOnly = false,
  showAddAction = true,
  title,
  timeZone = resolveTimeZone(),
  ...props
}: Readonly<ChecklistGroupProps>): ReactElement {
  const texts = usePatternTexts('checklist', defaultChecklistLabels)
  const addLabel = addLabelProp ?? texts.addSteps
  const locale = useLocaleTag(localeProp)
  const labels = { ...texts, ...labelsProp }
  const [composing, setComposing] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const restoreTriggerFocus = useRef(false)

  useEffect(() => {
    if (!composing && restoreTriggerFocus.current) {
      restoreTriggerFocus.current = false
      triggerRef.current?.focus()
    }
  }, [composing])

  if (composing && items.length > 0) setComposing(false)

  const grouped =
    emptyState === 'draft' ||
    items.length > 0 ||
    composing ||
    checklistFilterNarrows(filter)

  return (
    <div
      className={cn(CHECKLIST_ROOT_CLASSNAME, className)}
      data-density={density}
      data-readonly={readOnly || undefined}
      data-slot="checklist"
      {...props}
    >
      {grouped ? (
        <ChecklistRecordGroup
          actions={actions}
          addLabel={addLabel}
          authorOptions={authorOptions}
          autoFocusDraft={composing}
          chevron={chevron}
          creating={creating}
          density={density}
          filter={filter}
          items={items}
          labels={labels}
          locale={locale}
          newItemPlaceholder={newItemPlaceholder}
          newItemTitle={newItemTitle}
          onCreate={onCreate}
          onDraftEscape={
            composing
              ? () => {
                  restoreTriggerFocus.current = true
                  setComposing(false)
                }
              : undefined
          }
          onDraftLeave={composing ? () => setComposing(false) : undefined}
          onItemAuthorChange={onItemAuthorChange}
          onItemClick={onItemClick}
          onItemCompletionChange={onItemCompletionChange}
          onItemDelete={onItemDelete}
          onItemDueDateChange={onItemDueDateChange}
          onItemMove={onItemMove}
          onItemRename={onItemRename}
          onNewItemTitleChange={onNewItemTitleChange}
          readOnly={readOnly}
          showAddAction={showAddAction}
          timeZone={timeZone}
          title={title ?? ariaLabel}
        />
      ) : (
        <ChecklistTrigger
          addLabel={addLabel}
          disabled={readOnly}
          onClick={() => setComposing(true)}
          triggerRef={triggerRef}
        />
      )}

      {feedback}
    </div>
  )
}
