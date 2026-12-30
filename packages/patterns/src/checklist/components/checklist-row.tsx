'use client'

import { useSortable } from '@dnd-kit/react/sortable'
import { DotsSixVerticalIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import type { ReactElement } from 'react'
import type { PersonPropertyOption } from '../../properties/display/person/person-property'
import type { ChecklistLabels } from '../lib/labels'
import {
  CHECKLIST_ITEM_TYPE,
  CHECKLIST_SENSORS,
  handleMoveShortcut,
} from '../lib/sortable'
import {
  CHECKLIST_DELETE_BUTTON_CLASSNAME,
  type ChecklistDensity,
  type ChecklistFrame,
  checklistCheckboxVariants,
  checklistDragHandleVariants,
  checklistItemVariants,
} from '../lib/variants'
import type { ChecklistItem, ChecklistProps } from '../types/index'
import { ChecklistItemCard, ChecklistTitle } from './checklist-item-card'
import { ChecklistMetadata } from './checklist-metadata'
import { useDragTexts } from '../../layout-shared/hooks/use-drag-texts'

export function ChecklistRow({
  authorOptions,
  density,
  variant,
  item,
  itemCount,
  itemIndex,
  labels,
  locale,
  onItemClick,
  onItemAuthorChange,
  onCompletionChange,
  onDelete,
  onItemDueDateChange,
  onMove,
  onRename,
  timeZone,
}: Readonly<{
  authorOptions: readonly PersonPropertyOption[]
  density: ChecklistDensity
  variant: ChecklistFrame
  item: ChecklistItem
  itemCount: number
  itemIndex: number
  labels: ChecklistLabels
  locale: string
  onItemClick?: ChecklistProps['onItemClick']
  onItemAuthorChange?: ChecklistProps['onItemAuthorChange']
  onCompletionChange: (completed: boolean) => void
  onDelete?: () => void
  onItemDueDateChange?: ChecklistProps['onItemDueDateChange']
  onMove: (targetIndex: number) => void
  onRename: (title: string) => void
  timeZone: string
}>): ReactElement {
  const { roleDescription } = useDragTexts()
  const { handleRef, isDragSource, ref } = useSortable({
    accept: CHECKLIST_ITEM_TYPE,
    data: { type: CHECKLIST_ITEM_TYPE },
    disabled: itemCount < 2,
    group: 'checklist',
    id: item.id,
    index: itemIndex,
    sensors: CHECKLIST_SENSORS,
    transition: null,
    type: CHECKLIST_ITEM_TYPE,
  })

  const dragHandle = (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"
            aria-label={labels.reorderItem(item.title)}
            aria-roledescription={roleDescription}
            className={checklistDragHandleVariants({ variant })}
            data-slot="checklist-drag-handle"
            disabled={itemCount < 2}
            onKeyDown={(event) =>
              handleMoveShortcut(event, itemIndex, itemCount, onMove)
            }
            ref={handleRef}
            size="icon-sm"
            type="button"
            variant="ghost"
          />
        }
      >
        <DotsSixVerticalIcon aria-hidden="true" />
      </TooltipTrigger>
      <TooltipPopup>{labels.reorderHint}</TooltipPopup>
    </Tooltip>
  )

  return (
    <li
      className={checklistItemVariants({ variant })}
      data-completed={item.completed || undefined}
      data-dragging={isDragSource || undefined}
      data-slot="checklist-item"
      ref={ref}
    >
      {dragHandle}
      <ChecklistItemCard
        action={
          <>
            <ChecklistMetadata
              authorOptions={authorOptions}
              item={item}
              labels={labels}
              locale={locale}
              onItemAuthorChange={onItemAuthorChange}
              onItemDueDateChange={onItemDueDateChange}
              timeZone={timeZone}
            />
            {onDelete ? (
              <ChecklistDeleteButton
                label={labels.deleteItem(item.title)}
                onDelete={onDelete}
              />
            ) : null}
          </>
        }
        checkbox={
          <Checkbox
            aria-label={item.title}
            checked={item.completed}
            className={checklistCheckboxVariants({ density })}
            onCheckedChange={(checked) => onCompletionChange(checked === true)}
          />
        }
        density={density}
        variant={variant}
        title={
          <ChecklistTitle
            density={density}
            item={item}
            labels={labels}
            onItemClick={onItemClick}
            onRename={onRename}
          />
        }
      />
    </li>
  )
}

function ChecklistDeleteButton({
  label,
  onDelete,
}: Readonly<{ label: string; onDelete: () => void }>): ReactElement {
  return (
    <Button
      aria-label={label}
      className={CHECKLIST_DELETE_BUTTON_CLASSNAME}
      data-slot="checklist-delete"
      onClick={onDelete}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <TrashIcon aria-hidden="true" />
    </Button>
  )
}
