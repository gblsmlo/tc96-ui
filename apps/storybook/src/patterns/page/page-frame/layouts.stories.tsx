import { PageFrame, PageFrameGrid, PageFrameGridItem } from '@tc96/patterns'
import { Stack } from '@tc96/primitives/stack'
import type { ReactNode } from 'react'
import preview from '../../../../.storybook/preview'
import {
  inCanvas,
  mobile,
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
  tags: ['!autodocs'],
  title: 'Patterns/Page/PageFrame/Layouts',
})

/** For a panel the user reads before the content, such as filters. */
export const SidebarOnLeft = meta.story({ args: { sidebarSide: 'left' } })

/** For a panel that belongs to the whole page and starts at its top. */
export const HeaderOverContent = meta.story({ args: { headerSpan: 'content' } })

/** For a page of cards, such as a dashboard: the main ones in four of the six columns and the others beside them. */
export const WithGrid = meta.story({
  args: {
    children: (
      <PageFrameGrid>
        <PageFrameGridItem span={4}>
          <Placeholder>Main cards</Placeholder>
        </PageFrameGridItem>
        <PageFrameGridItem span={2}>
          <Placeholder>Cards beside them</Placeholder>
        </PageFrameGridItem>
      </PageFrameGrid>
    ),
    sidebar: undefined,
  },
})

/** On a phone or a tablet, for a panel that completes the content, such as details and activity. */
export const NarrowSidebarOnBottom = meta.story({ globals: mobile })

/** On a phone or a tablet, for a panel the user needs before the content, such as filters. */
export const NarrowSidebarOnTop = meta.story({
  args: { sidebarWhenNarrow: 'top' },
  globals: mobile,
})

/** On a phone or a tablet, for a panel the user can do without or reaches another way. */
export const NarrowSidebarHidden = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  globals: mobile,
})
