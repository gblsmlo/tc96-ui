'use client'

import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupListItem,
  RecordGroupViewProps,
} from '@tc96/patterns/record-group/core'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { documentsGroup } from './documents'
import type { documentsSchema } from './schemas'

const closedCount = 3

interface RecordSingleDocumentsProps extends RecordGroupViewProps<
  typeof documentsSchema
> {
  icons?: Readonly<Record<string, PropertyIcon>>
  value?: readonly RecordGroupListItem[]
  viewAllLabel: string
}

/** The documents of a record, closed at first: three of them and a button that shows the others in place. */
export function RecordSingleDocuments({
  viewAllLabel,
  ...group
}: Readonly<RecordSingleDocumentsProps>) {
  const [expanded, setExpanded] = useState(false)
  const documents = documentsGroup(group)
  const total = documents.value?.length ?? 0
  const folded = !expanded && total > closedCount

  return (
    <RecordGroupView
      {...documents}
      count={total}
      defaultOpen={false}
      footer={
        folded ? (
          <Button
            onClick={() => setExpanded(true)}
            size="sm"
            variant="secondary"
          >
            {viewAllLabel}
          </Button>
        ) : undefined
      }
      value={folded ? documents.value?.slice(0, closedCount) : documents.value}
    />
  )
}
