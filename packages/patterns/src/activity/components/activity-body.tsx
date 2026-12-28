import type { ReactElement, ReactNode } from 'react'

export function ActivityBody({
  children,
  slot,
}: Readonly<{ children: ReactNode; slot: string }>): ReactElement {
  return (
    <div
      className="mt-1 rounded-lg border bg-card p-3 text-card-foreground text-sm"
      data-slot={slot}
    >
      {children}
    </div>
  )
}
