import type { Decorator } from '@storybook/react-vite'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import type { PageFrameProps } from '@tc96/patterns'
import type { ReactNode } from 'react'

const containers = [
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  'full',
] as const satisfies ReadonlyArray<NonNullable<PageFrameProps['container']>>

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

const inCanvas = () => window.parent === window.top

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

const regionOutlines = [
  '*:data-[slot=page-frame-header]:rounded-md *:data-[slot=page-frame-header]:border *:data-[slot=page-frame-header]:border-dashed *:data-[slot=page-frame-header]:border-muted-foreground/40 *:data-[slot=page-frame-header]:p-2',
  '*:data-[slot=page-frame-content]:rounded-md *:data-[slot=page-frame-content]:border *:data-[slot=page-frame-content]:border-dashed *:data-[slot=page-frame-content]:border-muted-foreground/40 *:data-[slot=page-frame-content]:p-2',
  '*:data-[slot=page-frame-sidebar]:rounded-md *:data-[slot=page-frame-sidebar]:border *:data-[slot=page-frame-sidebar]:border-dashed *:data-[slot=page-frame-sidebar]:border-muted-foreground/40 *:data-[slot=page-frame-sidebar]:p-2',
  '*:data-[slot=page-frame-footer]:rounded-md *:data-[slot=page-frame-footer]:border *:data-[slot=page-frame-footer]:border-dashed *:data-[slot=page-frame-footer]:border-muted-foreground/40 *:data-[slot=page-frame-footer]:p-2',
].join(' ')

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

export const pageFrameArgTypes = {
  container: { control: 'radio', options: containers },
} as const

export const pageFrameParameters = {
  controls: {
    include: ['container', 'headerSpan', 'sidebarSide', 'sidebarWhenNarrow'],
  },
  docs: { story: { height: '24rem', inline: false } },
  layout: 'fullscreen' as const,
}

export const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

export const tablet = { viewport: { isRotated: false, value: 'tablet' } }

export const PageFrameCanvas: Decorator = (Story) => (
  <main className="flex h-dvh flex-col p-4">
    <Story />
  </main>
)
