import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageMain } from '@tc96/patterns'
import { Stack } from '@tc96/primitives/stack'
import type { ReactNode } from 'react'
import { expect } from 'storybook/test'

const sides = ['left', 'right'] as const
const headerSpans = ['full', 'content'] as const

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

const header = (
  <Placeholder>
    <h1>Page header</h1>
  </Placeholder>
)

const footer = <Placeholder>Page footer</Placeholder>

const sidebar = (
  <Stack>
    <Placeholder>Details</Placeholder>
    <Placeholder>Activity</Placeholder>
  </Stack>
)

const content = (
  <Stack align="start">
    <Placeholder className="w-full">Main content</Placeholder>
  </Stack>
)

const regionOutlines = [
  '*:data-[slot=page-main-header]:rounded-md *:data-[slot=page-main-header]:border *:data-[slot=page-main-header]:border-dashed *:data-[slot=page-main-header]:border-muted-foreground/40 *:data-[slot=page-main-header]:p-2',
  '*:data-[slot=page-main-content]:rounded-md *:data-[slot=page-main-content]:border *:data-[slot=page-main-content]:border-dashed *:data-[slot=page-main-content]:border-muted-foreground/40 *:data-[slot=page-main-content]:p-2',
  '*:data-[slot=page-main-sidebar]:rounded-md *:data-[slot=page-main-sidebar]:border *:data-[slot=page-main-sidebar]:border-dashed *:data-[slot=page-main-sidebar]:border-muted-foreground/40 *:data-[slot=page-main-sidebar]:p-2',
  '*:data-[slot=page-main-footer]:rounded-md *:data-[slot=page-main-footer]:border *:data-[slot=page-main-footer]:border-dashed *:data-[slot=page-main-footer]:border-muted-foreground/40 *:data-[slot=page-main-footer]:p-2',
].join(' ')

const rows = Array.from({ length: 40 }, (_, index) => index + 1)

const longContent = (
  <Stack align="start">
    {rows.map((row) => (
      <Placeholder className="w-full" key={row}>
        Row {row}
      </Placeholder>
    ))}
  </Stack>
)

const meta = {
  title: 'Patterns/Page/Main',
  component: PageMain,
  args: {
    children: content,
    className: regionOutlines,
  },
  argTypes: {
    headerSpan: { control: 'select', options: headerSpans },
    sidebarSide: { control: 'select', options: sides },
    children: { control: false },
    footer: { control: false },
    header: { control: false },
    sidebar: { control: false },
  },
  decorators: [
    (Story) => (
      <main className="flex h-dvh flex-col p-4">
        <Story />
      </main>
    ),
  ],
  parameters: {
    controls: { include: ['headerSpan', 'sidebarSide'] },
    docs: {
      description: {
        component:
          'The main region of a page inside an app shell. Mount it as the child of the shell, with the shell content area unpadded, and fill only the regions the page needs: header, footer and a side panel are all optional.',
      },
      story: { height: '24rem', inline: false },
    },
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PageMain>

export default meta

type Story = StoryObj<typeof meta>

const region = (root: HTMLElement, slot: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${slot}"]`)

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    await expect(region(canvasElement, 'page-main-header')).toBeNull()
    await expect(region(canvasElement, 'page-main-footer')).toBeNull()
    await expect(region(canvasElement, 'page-main-sidebar')).toBeNull()

    const root = region(canvasElement, 'page-main') as HTMLElement
    const body = region(canvasElement, 'page-main-content') as HTMLElement

    await expect(body.getBoundingClientRect().height).toBe(
      root.getBoundingClientRect().height,
    )
  },
}

export const HeaderContentFooter: Story = {
  args: { footer, header },
  play: async ({ canvasElement }) => {
    const top = region(canvasElement, 'page-main-header') as HTMLElement
    const body = region(canvasElement, 'page-main-content') as HTMLElement
    const bottom = region(canvasElement, 'page-main-footer') as HTMLElement

    await expect(top.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      body.getBoundingClientRect().top,
    )
    await expect(body.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      bottom.getBoundingClientRect().top,
    )
    await expect(region(canvasElement, 'page-main-sidebar')).toBeNull()
  },
}

export const FillsParentHeight: Story = {
  args: { footer, header },
  decorators: [
    (Story) => (
      <div className="h-80" data-testid="block-parent">
        <Story />
      </div>
    ),
  ],
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const parent = canvasElement.querySelector(
      '[data-testid="block-parent"]',
    ) as HTMLElement
    const root = region(canvasElement, 'page-main') as HTMLElement
    const bottom = region(canvasElement, 'page-main-footer') as HTMLElement

    await expect(root.getBoundingClientRect().height).toBe(
      parent.getBoundingClientRect().height,
    )
    await expect(bottom.getBoundingClientRect().bottom).toBe(
      root.getBoundingClientRect().bottom,
    )
  },
}

export const WithSidebar: Story = {
  args: { footer, header, sidebar },
  play: async ({ canvasElement }) => {
    const body = region(canvasElement, 'page-main-content') as HTMLElement
    const panel = region(canvasElement, 'page-main-sidebar') as HTMLElement

    await expect(body.getBoundingClientRect().right).toBeLessThanOrEqual(
      panel.getBoundingClientRect().left,
    )
    await expect(panel.getBoundingClientRect().width).toBe(384)
  },
}

export const SidebarOnTheLeft: Story = {
  args: { footer, header, sidebar, sidebarSide: 'left' },
  play: async ({ canvasElement }) => {
    const body = region(canvasElement, 'page-main-content') as HTMLElement
    const panel = region(canvasElement, 'page-main-sidebar') as HTMLElement

    await expect(panel.getBoundingClientRect().right).toBeLessThanOrEqual(
      body.getBoundingClientRect().left,
    )
  },
}

export const HeaderOverContent: Story = {
  args: { footer, header, headerSpan: 'content', sidebar },
  play: async ({ canvasElement }) => {
    const root = region(canvasElement, 'page-main') as HTMLElement
    const top = region(canvasElement, 'page-main-header') as HTMLElement
    const body = region(canvasElement, 'page-main-content') as HTMLElement
    const panel = region(canvasElement, 'page-main-sidebar') as HTMLElement
    const bottom = region(canvasElement, 'page-main-footer') as HTMLElement

    await expect(panel.getBoundingClientRect().top).toBe(
      top.getBoundingClientRect().top,
    )
    await expect(top.getBoundingClientRect().right).toBeLessThanOrEqual(
      panel.getBoundingClientRect().left,
    )
    await expect(top.getBoundingClientRect().left).toBe(
      body.getBoundingClientRect().left,
    )
    await expect(top.getBoundingClientRect().right).toBe(
      body.getBoundingClientRect().right,
    )
    await expect(panel.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      bottom.getBoundingClientRect().top,
    )
    await expect(bottom.getBoundingClientRect().width).toBe(
      root.getBoundingClientRect().width,
    )
  },
}

export const LongContent: Story = {
  args: { children: longContent, footer, header },
  play: async ({ canvasElement }) => {
    const root = region(canvasElement, 'page-main') as HTMLElement
    const viewport = region(
      canvasElement,
      'scroll-area-viewport',
    ) as HTMLElement
    const bottom = region(canvasElement, 'page-main-footer') as HTMLElement

    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(bottom.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      root.getBoundingClientRect().bottom,
    )
  },
}
