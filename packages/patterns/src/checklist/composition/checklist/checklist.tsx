'use client'

import { resolveTimeZone } from '@tc96/core/helpers/date'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ChecklistBody } from '../../components/checklist-body'
import { ChecklistHeader } from '../../components/checklist-header'
import { defaultChecklistLabels } from '../../lib/labels'
import { checklistVariants } from '../../lib/variants'
import type { ChecklistProps } from '../../types/index'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

/** A controlled checklist of items with a checkbox, an editable or openable title, author and due-date metadata, drag-and-drop ordering and a draft row that creates items. The consumer owns the items, the draft title and every change: the pattern never fetches, persists or reorders. */
export function Checklist({
  ariaLabel,
  authorOptions = [],
  className,
  creating = false,
  density = 'md',
  feedback,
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
  title,
  timeZone = resolveTimeZone(),
  variant = 'card',
  ...props
}: Readonly<ChecklistProps>): ReactElement {
  const texts = usePatternTexts('checklist', defaultChecklistLabels)
  const locale = useLocaleTag(localeProp)
  const labels = { ...texts, ...labelsProp }

  return (
    <section
      aria-label={ariaLabel}
      className={cn(checklistVariants({ variant }), className)}
      data-density={density}
      data-readonly={readOnly || undefined}
      data-slot="checklist"
      data-variant={variant}
      {...props}
    >
      <ChecklistHeader
        completed={items.filter((item) => item.completed).length}
        labels={labels}
        title={title}
        total={items.length}
      />

      <ChecklistBody
        authorOptions={authorOptions}
        creating={creating}
        density={density}
        frame={variant}
        items={items}
        labels={labels}
        locale={locale}
        newItemPlaceholder={newItemPlaceholder}
        newItemTitle={newItemTitle}
        onCreate={onCreate}
        onItemAuthorChange={onItemAuthorChange}
        onItemClick={onItemClick}
        onItemCompletionChange={onItemCompletionChange}
        onItemDelete={onItemDelete}
        onItemDueDateChange={onItemDueDateChange}
        onItemMove={onItemMove}
        onItemRename={onItemRename}
        onNewItemTitleChange={onNewItemTitleChange}
        readOnly={readOnly}
        timeZone={timeZone}
      />

      {feedback}
    </section>
  )
}
