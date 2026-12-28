'use client'

import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import type {
  RecordSingleLegal1Labels,
  RecordSingleLegal1Publication,
} from './types'

interface PublicationDialogProps {
  labels: RecordSingleLegal1Labels
  locale: string
  onClose?: () => void
  onDecide?: (id: string, decision: 'deadline') => void
  pending: boolean
  publication?: RecordSingleLegal1Publication
}

/** The whole text of a publication in a `RecordDialog` and, after it, the button that creates its deadline while nothing was decided. The other decisions are in the menu of its entry. */
export function PublicationDialog({
  labels,
  locale,
  onClose,
  onDecide,
  pending,
  publication,
}: Readonly<PublicationDialogProps>) {
  // The popup is still on screen while it closes, after the app cleared the publication.
  const [lastShown, setLastShown] = useState(publication)
  if (publication && publication !== lastShown) setLastShown(publication)
  const shown = pending ? undefined : (publication ?? lastShown)

  const day = parseDayOrInstant(shown?.publishedAt)
  const canDecide = onDecide !== undefined && !shown?.decided

  return (
    <RecordDialog
      cancelLabel={canDecide ? labels.cancelPublication : undefined}
      closeLabel={labels.closePublication}
      description={[shown?.division, day && formatDate(day, 'date', { locale })]
        .filter(Boolean)
        .join(' · ')}
      onOpenChange={() => onClose?.()}
      onSubmit={() => {
        if (canDecide && shown) onDecide(shown.id, 'deadline')
        return true
      }}
      open={pending || publication !== undefined}
      submitDisabled={pending}
      submitLabel={
        canDecide ? labels.decisions.deadline : labels.closePublication
      }
      submitOnModEnter={false}
      title={shown?.title ?? labels.loading}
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
    </RecordDialog>
  )
}
