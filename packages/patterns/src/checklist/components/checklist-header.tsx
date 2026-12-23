'use client'

import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'
import type { ChecklistLabels } from '../lib/labels'
import { ChecklistCount } from './checklist-count'

export function ChecklistHeader({
  completed,
  labels,
  title,
  total,
}: Readonly<{
  completed: number
  labels: ChecklistLabels
  title: ReactNode
  total: number
}>): ReactElement | null {
  if (title == null) return null

  return (
    <div className="flex items-center gap-2" data-slot="checklist-header">
      <Text size="sm" weight="medium">
        {title}
      </Text>
      {total > 0 ? (
        <ChecklistCount
          completed={completed}
          label={labels.progress(completed, total)}
          meter
          total={total}
        />
      ) : null}
    </div>
  )
}
