import type { ReactElement } from 'react'

export function RecordGroupMutedText({
  text,
  title,
}: Readonly<{ text: string; title?: string }>): ReactElement {
  return (
    <span
      className="truncate text-muted-foreground tabular-nums"
      data-slot="record-group-view-text"
      title={title}
    >
      {text}
    </span>
  )
}
