import { ScrollArea } from '@tc96/primitives/scroll-area'
import type { ComponentProps } from 'react'
import { expect, isInaccessible, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  FileList,
  FileTable,
  FilesWithFooter,
  longFileName,
  scrollAreaArgs,
} from './scroll-area-fixtures.tsx'

const viewportOf = (element: Element) =>
  element.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement

const rootOf = (canvasElement: HTMLElement) =>
  viewportOf(canvasElement).parentElement as HTMLElement

const contentOf = (viewport: HTMLElement) =>
  viewport.querySelector('[data-slot="scroll-area-content"]') as HTMLElement

const scrollbarsOf = (root: HTMLElement) =>
  Array.from(
    root.querySelectorAll<HTMLElement>(
      ':scope > [data-slot="scroll-area-scrollbar"]',
    ),
  )

const cornerOf = (root: HTMLElement) =>
  root.querySelector('[data-slot="scroll-area-corner"]') as HTMLElement

const waitForOverflow = (root: HTMLElement) =>
  waitFor(() => expect(root).toHaveAttribute('data-has-overflow-y'))

const table = {
  args: { className: 'h-72 w-80 max-w-full rounded-lg border' },
  render: (args: ComponentProps<typeof ScrollArea>) => (
    <ScrollArea {...args}>
      <FileTable />
    </ScrollArea>
  ),
}

const shortList = (args: ComponentProps<typeof ScrollArea>) => (
  <ScrollArea {...args}>
    <FileList rows={3} />
  </ScrollArea>
)

const meta = preview.meta({
  title: 'Primitives/ScrollArea/Behaviors',
  component: ScrollArea,
  tags: ['!autodocs'],
  args: { ...scrollAreaArgs },
  render: (args) => (
    <ScrollArea {...args}>
      <FileList />
    </ScrollArea>
  ),
})

export const FillsItsSizeWithTheViewport = meta.story({
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    const box = viewportOf(canvasElement).getBoundingClientRect()
    await expect(box.width).toBe(root.clientWidth)
    await expect(box.height).toBe(root.clientHeight)
  },
})

export const ShowsAScrollbarOnlyForTheOverflowingAxis = meta.story({
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitForOverflow(root)
    await expect(cornerOf(root)).toBeNull()
    await expect(scrollbarsOf(root)).toHaveLength(1)
    const box = scrollbarsOf(root)[0]?.getBoundingClientRect() as DOMRect
    await expect(box.height).toBeGreaterThan(box.width)
  },
})

export const ClampsLongContentToTheViewport = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    const name = canvas.getByText(longFileName)
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
    await expect(contentOf(viewport).getBoundingClientRect().width).toBe(
      viewport.clientWidth,
    )
  },
})

export const LetsLongContentScrollSidewaysWhenUnclamped = meta.story({
  args: { clampContentMinWidth: false },
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    const viewport = viewportOf(canvasElement)
    await waitFor(() => expect(root).toHaveAttribute('data-has-overflow-x'))
    await expect(
      contentOf(viewport).getBoundingClientRect().width,
    ).toBeGreaterThan(viewport.clientWidth)
  },
})

export const ShowsBothScrollbarsAndTheCorner = meta.story({
  ...table,
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitFor(() => expect(scrollbarsOf(root)).toHaveLength(2))
    await expect(cornerOf(root)).not.toBeNull()
  },
})

export const HidesTheScrollbarsFromAssistiveTechnology = meta.story({
  ...table,
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitFor(() => expect(scrollbarsOf(root)).toHaveLength(2))
    for (const part of [...scrollbarsOf(root), cornerOf(root)])
      await expect(isInaccessible(part)).toBe(true)
  },
})

export const ShowsNoScrollbarWhenContentFits = meta.story({
  render: shortList,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await expect(scrollbarsOf(rootOf(canvasElement))).toHaveLength(0)
  },
})

export const StaysOutOfTheTabOrderWhenContentFits = meta.story({
  render: shortList,
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.tab()
    await expect(viewportOf(canvasElement)).not.toHaveFocus()
  },
})

export const TakesFocusByTabWhenContentOverflows = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    await waitForOverflow(rootOf(canvasElement))
    await userEvent.tab()
    await expect(viewportOf(canvasElement)).toHaveFocus()
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const viewport = viewportOf(canvasElement)
    await waitForOverflow(rootOf(canvasElement))
    await userEvent.tab()
    await expect(viewport).toHaveFocus()
    await expect(viewport.matches(':focus-visible')).toBe(true)
    await waitFor(() =>
      expect(getComputedStyle(viewport).boxShadow).not.toBe('none'),
    )
  },
})

export const ShowsTheScrollbarOnHover = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const root = rootOf(canvasElement)
    await waitForOverflow(root)
    const [scrollbar] = scrollbarsOf(root)
    await expect(scrollbar).not.toBeVisible()
    await userEvent.hover(viewportOf(canvasElement))
    await waitFor(() => expect(scrollbar).toBeVisible())
    await userEvent.unhover(viewportOf(canvasElement))
    await waitFor(() => expect(scrollbar).not.toBeVisible(), { timeout: 2000 })
    await expect(scrollbar).not.toBeVisible()
  },
})

export const ShowsTheScrollbarWhileScrolling = meta.story({
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitForOverflow(root)
    const [scrollbar] = scrollbarsOf(root)
    const viewport = viewportOf(canvasElement)
    viewport.dispatchEvent(
      new WheelEvent('wheel', { bubbles: true, deltaY: 200 }),
    )
    viewport.scrollTo({ top: 200 })
    await waitFor(() => expect(scrollbar).toBeVisible())
    await waitFor(() => expect(scrollbar).not.toBeVisible(), { timeout: 3000 })
    await expect(scrollbar).not.toBeVisible()
  },
})

export const MarksWhichEdgeHasMoreContent = meta.story({
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    const viewport = viewportOf(canvasElement)
    await waitFor(() => expect(root).toHaveAttribute('data-overflow-y-end'))
    await expect(root).not.toHaveAttribute('data-overflow-y-start')
    viewport.scrollTo({ top: viewport.scrollHeight })
    await waitFor(() => expect(root).toHaveAttribute('data-overflow-y-start'))
    await waitFor(() => expect(root).not.toHaveAttribute('data-overflow-y-end'))
    await expect(root).toHaveAttribute('data-overflow-y-start')
  },
})

export const LetsAChildFillTheViewport = meta.story({
  args: { fill: true },
  render: (args) => (
    <ScrollArea {...args}>
      <FilesWithFooter />
    </ScrollArea>
  ),
  play: async ({ canvas, canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await expect(contentOf(viewport).getBoundingClientRect().height).toBe(
      viewport.clientHeight,
    )
    await expect(
      canvas.getByText('3 files').getBoundingClientRect().bottom,
    ).toBeCloseTo(viewport.getBoundingClientRect().bottom - 4, 0)
  },
})

export const KeepsContentClearOfTheScrollbar = meta.story({
  args: { scrollbarGutter: true },
  play: async ({ canvas, canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitForOverflow(root)
    const list = canvas.getByRole('list', { name: 'Files' })
    await expect(list.getBoundingClientRect().right).toBeLessThanOrEqual(
      scrollbarsOf(root)[0]?.getBoundingClientRect().left as number,
    )
  },
})
