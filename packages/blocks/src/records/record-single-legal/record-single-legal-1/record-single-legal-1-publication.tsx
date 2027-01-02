'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { defaultRecordSingleLegal1Labels } from './labels'
import type {
  RecordSingleLegal1Labels,
  RecordSingleLegal1Publication,
} from './types'

const publicationDialogSchema = defineRecordDialog({
  defaults: [],
  key: 'publication',
  properties: [],
  texts: {
    submit: defaultRecordSingleLegal1Labels.closePublication,
    title: defaultRecordSingleLegal1Labels.publication,
  },
})

interface PublicationDialogProps {
  labels: RecordSingleLegal1Labels
  locale?: string
  onClose?: () => void
  onDecide?: (id: string, decision: 'deadline') => void
  pending: boolean
  publication?: RecordSingleLegal1Publication
}

/** The whole text of a publication in a dialog and, after it, the button that creates its deadline while nothing was decided. The other decisions are in the menu of its entry. */
export function PublicationDialog({
  labels,
  locale: localeProp,
  onClose,
  onDecide,
  pending,
  publication,
}: Readonly<PublicationDialogProps>) {
  const locale = useLocaleTag(localeProp)
  // The popup is still on screen while it closes, after the app cleared the publication.
  const [lastShown, setLastShown] = useState(publication)
  if (publication && publication !== lastShown) setLastShown(publication)
  const shown = pending ? undefined : (publication ?? lastShown)

  const day = parseDayOrInstant(shown?.publishedAt)
  const canDecide = onDecide !== undefined && !shown?.decided

  return (
    <RecordDialogForm
      variant="plain"
      onCreate={() => {
        if (canDecide && shown) onDecide(shown.id, 'deadline')
      }}
      onOpenChange={() => onClose?.()}
      open={pending || publication !== undefined}
      schema={publicationDialogSchema}
      submitDisabled={() => pending}
      submitOnModEnter={false}
      texts={{
        cancel: canDecide ? labels.cancelPublication : undefined,
        close: labels.closePublication,
        description: [
          shown?.division,
          day && formatDate(day, 'date', { locale }),
        ]
          .filter(Boolean)
          .join(' · '),
        submit: canDecide ? labels.decisions.deadline : labels.closePublication,
        title: shown?.title ?? labels.loading,
      }}
      titleAncestor={labels.publication}
    >
      {shown ? (
        <Text
          className="whitespace-pre-line"
          leading="relaxed"
          render={<p />}
          size="sm"
        >
          {shown.text}
        </Text>
      ) : (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      )}
    </RecordDialogForm>
  )
}
