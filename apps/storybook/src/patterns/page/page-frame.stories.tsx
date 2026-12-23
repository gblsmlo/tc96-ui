import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageFrame } from '@tc96/patterns'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Stack } from '@tc96/primitives/stack'
import type { ReactNode } from 'react'
import { expect } from 'storybook/test'

const sides = ['left', 'right'] as const
const headerSpans = ['full', 'content'] as const
const containers = ['sm', 'md', 'lg', 'xl', 'full'] as const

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

const content = <MainContent />

const regionOutlines = [
  '*:data-[slot=page-frame-header]:rounded-md *:data-[slot=page-frame-header]:border *:data-[slot=page-frame-header]:border-dashed *:data-[slot=page-frame-header]:border-muted-foreground/40 *:data-[slot=page-frame-header]:p-2',
  '*:data-[slot=page-frame-content]:rounded-md *:data-[slot=page-frame-content]:border *:data-[slot=page-frame-content]:border-dashed *:data-[slot=page-frame-content]:border-muted-foreground/40 *:data-[slot=page-frame-content]:p-2',
  '*:data-[slot=page-frame-sidebar]:rounded-md *:data-[slot=page-frame-sidebar]:border *:data-[slot=page-frame-sidebar]:border-dashed *:data-[slot=page-frame-sidebar]:border-muted-foreground/40 *:data-[slot=page-frame-sidebar]:p-2',
  '*:data-[slot=page-frame-footer]:rounded-md *:data-[slot=page-frame-footer]:border *:data-[slot=page-frame-footer]:border-dashed *:data-[slot=page-frame-footer]:border-muted-foreground/40 *:data-[slot=page-frame-footer]:p-2',
].join(' ')

const rows = Array.from({ length: 40 }, (_, index) => index + 1)

const longContent = (
  <ScrollArea className="min-h-0 flex-1">
    <Stack align="start">
      {rows.map((row) => (
        <Placeholder className="w-full" key={row}>
          Row {row}
        </Placeholder>
      ))}
    </Stack>
  </ScrollArea>
)

const meta = {
  title: 'Patterns/PageFrame',
  component: PageFrame,
  args: {
    children: content,
    className: regionOutlines,
  },
  argTypes: {
    container: { control: 'radio', options: containers },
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
    controls: { include: ['container', 'headerSpan', 'sidebarSide'] },
    docs: {
      description: {
        component:
          'The main region of a page inside an app shell. Mount it as the child of the shell, with the shell content area unpadded, and fill only the regions the page needs: header, footer and a side panel are all optional.',
      },
      story: { height: '24rem', inline: false },
    },
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PageFrame>

export default meta

type Story = StoryObj<typeof meta>

const region = (root: HTMLElement, slot: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${slot}"]`)

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(region(canvasElement, 'page-frame-header')).toBeNull()
    await expect(region(canvasElement, 'page-frame-footer')).toBeNull()
    await expect(region(canvasElement, 'page-frame-sidebar')).toBeNull()

    const root = region(canvasElement, 'page-frame') as HTMLElement
    const body = region(canvasElement, 'page-frame-content') as HTMLElement

    await expect(body.getBoundingClientRect().height).toBe(
      root.getBoundingClientRect().height,
    )
  },
}

export const HeaderContentFooter: Story = {
  args: { footer, header },
  play: async ({ canvasElement }) => {
    const top = region(canvasElement, 'page-frame-header') as HTMLElement
    const body = region(canvasElement, 'page-frame-content') as HTMLElement
    const bottom = region(canvasElement, 'page-frame-footer') as HTMLElement

    await expect(top.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      body.getBoundingClientRect().top,
    )
    await expect(body.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      bottom.getBoundingClientRect().top,
    )
    await expect(region(canvasElement, 'page-frame-sidebar')).toBeNull()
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
    const root = region(canvasElement, 'page-frame') as HTMLElement
    const bottom = region(canvasElement, 'page-frame-footer') as HTMLElement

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
    const body = region(canvasElement, 'page-frame-content') as HTMLElement
    const panel = region(canvasElement, 'page-frame-sidebar') as HTMLElement

    await expect(body.getBoundingClientRect().right).toBeLessThanOrEqual(
      panel.getBoundingClientRect().left,
    )
    await expect(panel.getBoundingClientRect().width).toBe(384)
  },
}

export const SidebarOnTheLeft: Story = {
  args: { footer, header, sidebar, sidebarSide: 'left' },
  play: async ({ canvasElement }) => {
    const body = region(canvasElement, 'page-frame-content') as HTMLElement
    const panel = region(canvasElement, 'page-frame-sidebar') as HTMLElement

    await expect(panel.getBoundingClientRect().right).toBeLessThanOrEqual(
      body.getBoundingClientRect().left,
    )
  },
}

export const HeaderOverContent: Story = {
  args: { footer, header, headerSpan: 'content', sidebar },
  play: async ({ canvasElement }) => {
    const root = region(canvasElement, 'page-frame') as HTMLElement
    const top = region(canvasElement, 'page-frame-header') as HTMLElement
    const body = region(canvasElement, 'page-frame-content') as HTMLElement
    const panel = region(canvasElement, 'page-frame-sidebar') as HTMLElement
    const bottom = region(canvasElement, 'page-frame-footer') as HTMLElement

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

export const ContentThatScrolls: Story = {
  args: { children: longContent, footer, header },
  play: async ({ canvasElement }) => {
    const root = region(canvasElement, 'page-frame') as HTMLElement
    const viewport = region(
      canvasElement,
      'scroll-area-viewport',
    ) as HTMLElement
    const bottom = region(canvasElement, 'page-frame-footer') as HTMLElement

    const body = region(canvasElement, 'page-frame-content') as HTMLElement

    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(body.scrollHeight).toBe(body.clientHeight)
    await expect(root.scrollHeight).toBe(root.clientHeight)
    await expect(bottom.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      root.getBoundingClientRect().bottom,
    )
  },
}

export const Contained: Story = {
  args: { container: 'md', footer, header },
  parameters: { viewport: { defaultViewport: 'desktop' } },
  play: async ({ canvasElement }) => {
    const root = region(canvasElement, 'page-frame') as HTMLElement
    const parent = root.parentElement as HTMLElement
    const rect = root.getBoundingClientRect()
    const parentRect = parent.getBoundingClientRect()

    await expect(rect.width).toBeLessThanOrEqual(768)
    await expect(rect.left - parentRect.left).toBeCloseTo(
      parentRect.right - rect.right,
      0,
    )
    for (const slot of [
      'page-frame-header',
      'page-frame-content',
      'page-frame-footer',
    ]) {
      const box = (
        region(canvasElement, slot) as HTMLElement
      ).getBoundingClientRect()
      await expect(box.left).toBeGreaterThanOrEqual(rect.left)
      await expect(box.right).toBeLessThanOrEqual(rect.right)
    }
  },
}
