import type { ReactElement } from 'react'

/** The color of a project, beside its name. */
export function ProjectDot({
  color,
}: Readonly<{ color: string | undefined }>): ReactElement {
  return (
    <span
      aria-hidden="true"
      className="size-2 shrink-0 rounded-full bg-muted-foreground"
      style={color ? { backgroundColor: color } : undefined}
    />
  )
}
