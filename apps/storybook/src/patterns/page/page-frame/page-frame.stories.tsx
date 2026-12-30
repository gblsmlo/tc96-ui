import { PageFrame } from '@tc96/patterns'
import { Stack } from '@tc96/primitives/stack'
import type { ReactNode } from 'react'
import preview from '../../../../.storybook/preview'
import {
  inCanvas,
  PageFrameCanvas,
  pageFrameControls,
  pageFrameParameters,
  regionOutlines,
} from './page-frame-fixtures.tsx'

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

const meta = preview.meta({
  args: {
    children: <MainContent />,
    className: regionOutlines,
    container: 'xl',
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
  },
  component: PageFrame,
  decorators: [PageFrameCanvas],
  parameters: { controls: pageFrameControls, ...pageFrameParameters },
  tags: ['autodocs'],
  title: 'Patterns/Page/PageFrame',
})

export const Default = meta.story()
