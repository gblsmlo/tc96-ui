import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import type { ReactNode } from 'react'
import { inCanvas, regionOutlines } from './page-frame-fixtures.tsx'

function Placeholder({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-md border border-border bg-card px-3 py-2 text-card-foreground text-sm ${className}`}
    >
      {children}
    </div>
  )
}

function MainContent() {
  return inCanvas() ? (
    <Stack align="center" className="h-full justify-center">
      <Placeholder className="flex min-h-full min-w-full items-center justify-center">
        Main content
      </Placeholder>
    </Stack>
  ) : (
    <Stack align="start">
      <Placeholder className="w-full">Main content</Placeholder>
    </Stack>
  )
}

const rows = Array.from({ length: 40 }, (_, index) => index + 1)

export function LongPanel() {
  return (
    <Stack align="start">
      {rows.map((row) => (
        <Placeholder className="w-full" key={row}>
          Row {row}
        </Placeholder>
      ))}
    </Stack>
  )
}

export function LongContent() {
  return (
    <ScrollArea className="min-h-0 flex-1">
      <LongPanel />
    </ScrollArea>
  )
}

export const pageFrameArgs = {
  children: <MainContent />,
  className: regionOutlines,
  container: 'xl' as const,
  footer: <Placeholder>Page footer</Placeholder>,
  header: (
    <Placeholder>
      <h1>Page header</h1>
    </Placeholder>
  ),
  sidebar: (
    <Stack>
      <Placeholder>Details</Placeholder>
      <Placeholder>Activity</Placeholder>
    </Stack>
  ),
}
