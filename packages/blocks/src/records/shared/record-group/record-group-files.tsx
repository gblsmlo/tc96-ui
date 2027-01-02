'use client'

import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import {
  type RecordGroupListDefinition,
  type RecordGroupListItem,
  type RecordGroupViewProps,
} from '@tc96/patterns/records/record-group/core'
import { Button } from '@tc96/primitives/button'
import { defaultRecordGroupViewLabels } from '@tc96/patterns/records/record-group/core'
import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { useState } from 'react'
import { documentsGroup } from './documents'
import type { DocumentsRecordGroupSchema } from './list/documents-schema-ui'

const closedCount = 3

export type RecordGroupFilesProps<
  S extends RecordGroupListDefinition = DocumentsRecordGroupSchema,
> = Omit<RecordGroupViewProps<S>, 'count' | 'footer' | 'value'> & {
  value?: readonly RecordGroupListItem[]
  viewAllLabel?: string
}

/** The documents of a record, closed at first unless `defaultOpen`: three of them and a button that shows the others in place. */
export function RecordGroupFiles<
  S extends RecordGroupListDefinition = DocumentsRecordGroupSchema,
>({
  defaultOpen = false,
  viewAllLabel,
  ...group
}: Readonly<RecordGroupFilesProps<S>>) {
  const texts = usePatternTexts('recordGroup', defaultRecordGroupViewLabels)
  const [expanded, setExpanded] = useState(false)
  const documents = documentsGroup(group)
  const total = documents.value?.length ?? 0
  const folded = !expanded && total > closedCount

  return (
    <RecordGroupView
      {...(documents as unknown as RecordGroupViewProps<S>)}
      count={total}
      defaultOpen={defaultOpen}
      footer={
        folded ? (
          <Button
            onClick={() => setExpanded(true)}
            size="sm"
            variant="secondary"
          >
            {viewAllLabel ?? texts.viewAll}
          </Button>
        ) : undefined
      }
      value={
        (folded
          ? documents.value?.slice(0, closedCount)
          : documents.value) as RecordGroupViewProps<S>['value']
      }
    />
  )
}
