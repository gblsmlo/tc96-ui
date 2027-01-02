'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { RecordGroup } from '@tc96/patterns/records/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/records/record-group/composition/record-group-row/record-group-row'
import type { ReactNode } from 'react'
import { useFlowInspectorLabels } from '../../store/flow-inspector-context'
import type { FlowInspectorLabels } from '../../types'

/** One label and value pair of the details list. */
export interface FlowInspectorDetail {
  /** Stable key of the item. */
  id: string
  /** Label of the item. */
  label: string
  /** Text value; an item with neither value nor owner is not drawn. */
  value?: ReactNode
  /** Owner shown with avatar or initials. */
  owner?: { name: string; avatarUrl?: string }
}

/** Props of `FlowInspectorDetails`. */
export interface FlowInspectorDetailsProps {
  /** Class names for the list. */
  className?: string
  /** Items to show, in order. */
  items: readonly FlowInspectorDetail[]
  /** Overrides of the default texts. */
  labels?: Partial<FlowInspectorLabels>
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

/** Read-only list of the details of a step. */
export function FlowInspectorDetails({
  className,
  items,
  labels: labelOverrides,
}: FlowInspectorDetailsProps) {
  const labels = useFlowInspectorLabels(labelOverrides)
  const visible = items.filter(
    (item) => item.owner || (item.value !== undefined && item.value !== null),
  )

  return (
    <RecordGroup
      className={className}
      collapsible={false}
      title={labels.details}
      variant="card"
    >
      {visible.map((item) => (
        <RecordGroupRow key={item.id} label={item.label}>
          {item.owner ? (
            <span className="flex min-w-0 items-center gap-2">
              <Avatar size="sm">
                {item.owner.avatarUrl ? (
                  <AvatarImage alt="" src={item.owner.avatarUrl} />
                ) : null}
                <AvatarFallback>{initialsOf(item.owner.name)}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 truncate">{item.owner.name}</span>
            </span>
          ) : (
            <span className="min-w-0 break-words">{item.value}</span>
          )}
        </RecordGroupRow>
      ))}
    </RecordGroup>
  )
}
