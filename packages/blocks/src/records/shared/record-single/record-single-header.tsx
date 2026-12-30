import { EditableText } from '@tc96/patterns/properties/display/editable-text/editable-text'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'
import type { KeyboardEvent } from 'react'

/** Makes the title a field: its accessible name and what receives the new title. */
export interface RecordSingleTitleEditing {
  label: string
  onChange: (title: string) => void
}

const finishOnEnter = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
  event.preventDefault()
  if (event.target instanceof HTMLElement) event.target.blur()
}

/** The title of the record, with a skeleton while it loads; with `editing` it is a field that wraps and never commits an empty title. */
export function RecordSingleTitle({
  editing,
  labels,
  pending,
  title,
}: Readonly<{
  editing?: RecordSingleTitleEditing
  labels: Readonly<{ loading: string }>
  pending: boolean
  title?: string
}>) {
  if (pending)
    return (
      <output aria-busy="true" aria-label={labels.loading}>
        <Skeleton className="h-8 w-2/3" />
      </output>
    )

  return (
    <Text
      family="heading"
      onKeyDown={editing ? finishOnEnter : undefined}
      render={
        <h1>
          {editing ? (
            <EditableText
              ariaLabel={editing.label}
              multiline
              onCommit={(next) => next && editing.onChange(next)}
              revertWhenEmpty
              size="lg"
              value={title ?? null}
            />
          ) : (
            title
          )}
        </h1>
      }
      size="2xl"
      tracking="tight"
      weight="semibold"
    />
  )
}
