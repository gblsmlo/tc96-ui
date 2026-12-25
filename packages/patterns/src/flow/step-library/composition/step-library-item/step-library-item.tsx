'use client'

import { DotsSixVerticalIcon } from '@phosphor-icons/react'
import { FlowCard } from '@tc96/patterns/flow-card/components/flow-card'
import { type DragEvent, type ReactElement, useId } from 'react'
import {
  FLOW_STEP_TRANSFER_TYPE,
  serializeStepTransfer,
} from '../../../canvas/core'
import { StepTypeIcon } from '../../components/step-type-icon'
import {
  flowStepLibraryItemCardVariants,
  flowStepLibraryItemDescriptionClassName,
  flowStepLibraryItemGripClassName,
  flowStepLibraryItemVariants,
} from '../../lib/variants'
import type { FlowStepLibraryItemProps } from '../../types'

/** Piece of one step type: drag it to the canvas, or click it to call `onAdd`. */
export function FlowStepLibraryItem({
  collapsed = false,
  disabled = false,
  icon,
  layout = 'grid',
  onAdd,
  type,
}: Readonly<FlowStepLibraryItemProps>): ReactElement {
  const descriptionId = useId()
  const describes = Boolean(type.description) && !collapsed

  const onDragStart = (event: DragEvent) => {
    event.dataTransfer.setData(
      FLOW_STEP_TRANSFER_TYPE,
      serializeStepTransfer(type),
    )
    event.dataTransfer.setData('text/plain', type.label)
    event.dataTransfer.effectAllowed = 'copy'
  }

  const grip = (
    <DotsSixVerticalIcon
      aria-hidden="true"
      className={flowStepLibraryItemGripClassName}
    />
  )

  return (
    <button
      aria-describedby={describes ? descriptionId : undefined}
      aria-label={type.label}
      className={flowStepLibraryItemVariants({ collapsed })}
      data-kind={type.kind ?? 'action'}
      data-slot="flow-step-library-item"
      disabled={disabled}
      draggable={!disabled}
      onClick={() => onAdd(type)}
      onDragStart={onDragStart}
      title={collapsed ? type.label : type.description}
      type="button"
    >
      {collapsed ? (
        <StepTypeIcon icon={icon} type={type} />
      ) : (
        <FlowCard
          className={flowStepLibraryItemCardVariants({ layout })}
          render={<span />}
        >
          {layout === 'list' ? (
            <>
              <StepTypeIcon icon={icon} type={type} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-medium text-sm leading-5">
                  {type.label}
                </span>
                {describes ? (
                  <span
                    className={flowStepLibraryItemDescriptionClassName}
                    id={descriptionId}
                  >
                    {type.description}
                  </span>
                ) : null}
              </span>
              {grip}
            </>
          ) : (
            <>
              <span className="flex w-full items-start justify-between">
                <StepTypeIcon icon={icon} type={type} />
                {grip}
              </span>
              <span className="line-clamp-2 font-medium text-sm leading-5">
                {type.label}
              </span>
              {describes ? (
                <span className="sr-only" id={descriptionId}>
                  {type.description}
                </span>
              ) : null}
            </>
          )}
        </FlowCard>
      )}
    </button>
  )
}
