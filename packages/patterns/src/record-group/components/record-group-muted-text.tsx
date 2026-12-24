import type { ReactElement } from 'react'

export function RecordGroupMutedText({
  text,
}: Readonly<{ text: string }>): ReactElement {
  return (
    <span
      className="truncate text-muted-foreground tabular-nums"
      data-slot="record-group-view-text"
    >
      {text}
    </span>
  )
}
