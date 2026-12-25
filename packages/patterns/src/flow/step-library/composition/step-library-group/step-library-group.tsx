'use client'

import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import {
  flowStepGroupClassName,
  flowStepGroupLabelClassName,
  flowStepLibraryItemsVariants,
} from '../../lib/variants'
import type { FlowStepLibraryGroupProps } from '../../types'
import { FlowStepLibraryItem } from '../step-library-item/step-library-item'

/** One group of step types, a `fieldset` named by the group label. */
export function FlowStepLibraryGroup({
  collapsed = false,
  disabled = false,
  group,
  icons,
  layout = 'grid',
  onAdd,
}: Readonly<FlowStepLibraryGroupProps>): ReactElement {
  return (
    <fieldset
      className={flowStepGroupClassName}
      data-slot="flow-step-library-group"
    >
      <legend
        className={cn(flowStepGroupLabelClassName, collapsed && 'sr-only')}
      >
        {group.label}
      </legend>
      <div
        className={flowStepLibraryItemsVariants({
          layout: collapsed ? 'collapsed' : layout,
        })}
      >
        {group.types.map((type) => (
          <FlowStepLibraryItem
            collapsed={collapsed}
            disabled={disabled}
            icon={icons?.[type.id]}
            key={type.id}
            layout={layout}
            onAdd={onAdd}
            type={type}
          />
        ))}
      </div>
    </fieldset>
  )
}
