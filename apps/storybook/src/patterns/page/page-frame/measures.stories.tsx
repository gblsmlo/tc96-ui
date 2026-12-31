import { PageFrame, PageFrameGrid, PageFrameGridItem } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  mobile,
  PageFrameCanvas,
  pageFrameParameters,
  tablet,
} from './page-frame-fixtures.tsx'
import { LongContent, LongPanel, pageFrameArgs } from './page-frame-harness.tsx'

const meta = preview.meta({
  args: pageFrameArgs,
  component: PageFrame,
  decorators: [PageFrameCanvas],
  parameters: pageFrameParameters,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Page/PageFrame/Measures',
})

const slot = (root: HTMLElement, name: string) => {
  const element = root.querySelector<HTMLElement>(`[data-slot="${name}"]`)
  if (!element) throw new Error(`The frame did not render ${name}.`)
  return element
}

const box = (root: HTMLElement, name: string) =>
  slot(root, name).getBoundingClientRect()

export const ContentAloneTakesTheWholeFrame = meta.story({
  args: { footer: undefined, header: undefined, sidebar: undefined },
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const content = box(canvasElement, 'page-frame-content')

    await expect(content.width).toBe(frame.width)
    await expect(content.height).toBe(frame.height)
  },
})

export const RegionsStackFromHeaderToFooter = meta.story({
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const content = box(canvasElement, 'page-frame-content')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(header.bottom).toBeLessThanOrEqual(content.top)
    await expect(content.bottom).toBeLessThanOrEqual(footer.top)
  },
})

export const FooterReachesTheEndOfTheParent = meta.story({
  decorators: [
    (Story) => (
      <div className="h-80">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const parent = slot(canvasElement, 'page-frame').parentElement
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(footer.bottom).toBe(parent?.getBoundingClientRect().bottom)
  },
})

export const SidebarTakes384PixelsAfterTheContent = meta.story({
  play: async ({ canvasElement }) => {
    const content = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(content.right).toBeLessThanOrEqual(sidebar.left)
    await expect(sidebar.width).toBe(384)
  },
})

const inGrid = (
  <PageFrameGrid>
    <PageFrameGridItem span={4}>Main</PageFrameGridItem>
    <PageFrameGridItem span={2}>Beside</PageFrameGridItem>
  </PageFrameGrid>
)

const gridItems = (root: HTMLElement) =>
  [
    ...root.querySelectorAll<HTMLElement>('[data-slot="page-frame-grid-item"]'),
  ].map((item) => item.getBoundingClientRect())

export const TwoGridColumnsKeepTheWidthOfTheSidebar = meta.story({
  args: { children: inGrid, sidebar: undefined },
  decorators: [
    (Story) => (
      <div className="w-4xl">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const [main, beside] = gridItems(canvasElement)

    await expect(beside?.width).toBe(384)
    await expect(beside?.left).toBe((main?.right ?? 0) + 16)
  },
})

export const GridIsOneColumnWhenNarrow = meta.story({
  args: { children: inGrid, sidebar: undefined },
  globals: mobile,
  play: async ({ canvasElement }) => {
    const [main, beside] = gridItems(canvasElement)

    await expect(beside?.width).toBe(main?.width)
    await expect(beside?.top).toBeGreaterThanOrEqual(main?.bottom ?? 0)
  },
})

export const LeftSidebarSitsBeforeTheContent = meta.story({
  args: { sidebarSide: 'left' },
  play: async ({ canvasElement }) => {
    await expect(
      box(canvasElement, 'page-frame-sidebar').right,
    ).toBeLessThanOrEqual(box(canvasElement, 'page-frame-content').left)
  },
})

export const ContentHeaderLeavesTheTopToTheSidebar = meta.story({
  args: { headerSpan: 'content' },
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const header = box(canvasElement, 'page-frame-header')
    const content = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(sidebar.top).toBe(header.top)
    await expect(header.right).toBeLessThanOrEqual(sidebar.left)
    await expect(header.left).toBe(content.left)
    await expect(header.right).toBe(content.right)
    await expect(sidebar.bottom).toBeLessThanOrEqual(footer.top)
    await expect(footer.width).toBe(frame.width)
  },
})

export const LongContentScrollsInsideItself = meta.story({
  args: { children: <LongContent /> },
  play: async ({ canvasElement }) => {
    const frame = slot(canvasElement, 'page-frame')
    const content = slot(canvasElement, 'page-frame-content')
    const viewport = slot(content, 'scroll-area-viewport')

    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(content.scrollHeight).toBe(content.clientHeight)
    await expect(frame.scrollHeight).toBe(frame.clientHeight)
  },
})

export const ContainerIsCenteredAtItsMaximumWidth = meta.story({
  args: { container: 'md' },
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  play: async ({ canvasElement }) => {
    const frame = slot(canvasElement, 'page-frame')
    const inner = frame.getBoundingClientRect()
    const outer = (frame.parentElement as HTMLElement).getBoundingClientRect()

    await expect(inner.width).toBe(768)
    await expect(inner.left - outer.left).toBeGreaterThan(0)
    await expect(inner.left - outer.left).toBeCloseTo(
      outer.right - inner.right,
      0,
    )
  },
})

export const TabletSidebarTakesTheWidthBelowTheContent = meta.story({
  globals: tablet,
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const content = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(content.width).toBe(frame.width)
    await expect(sidebar.width).toBe(frame.width)
    await expect(content.bottom).toBeLessThanOrEqual(sidebar.top)
    await expect(sidebar.bottom).toBeLessThanOrEqual(footer.top)
  },
})

export const MobileSidebarOnTopSitsBetweenTheHeaderAndTheContent = meta.story({
  args: { headerSpan: 'content', sidebarWhenNarrow: 'top' },
  globals: mobile,
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const content = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(header.bottom).toBeLessThanOrEqual(sidebar.top)
    await expect(sidebar.bottom).toBeLessThanOrEqual(content.top)
    await expect(content.bottom).toBeLessThanOrEqual(footer.top)
  },
})

export const MobileHiddenSidebarLeavesItsSpaceToTheContent = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  globals: mobile,
  play: async ({ canvasElement }) => {
    const content = box(canvasElement, 'page-frame-content')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(slot(canvasElement, 'page-frame-sidebar')).not.toBeVisible()
    await expect(footer.top - content.bottom).toBe(16)
  },
})

export const HiddenSidebarShowsBesideTheContentWhenItFits = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  play: async ({ canvasElement }) => {
    await expect(slot(canvasElement, 'page-frame-sidebar')).toBeVisible()
    await expect(
      box(canvasElement, 'page-frame-content').right,
    ).toBeLessThanOrEqual(box(canvasElement, 'page-frame-sidebar').left)
  },
})

export const MobileLongSidebarScrollsAndLeavesRoomForTheContent = meta.story({
  args: { children: <LongContent />, sidebar: <LongPanel /> },
  globals: mobile,
  play: async ({ canvasElement }) => {
    const frame = slot(canvasElement, 'page-frame')
    const sidebar = slot(canvasElement, 'page-frame-sidebar')
    const viewport = slot(sidebar, 'scroll-area-viewport')

    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(viewport.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      sidebar.getBoundingClientRect().bottom,
    )
    await expect(
      box(canvasElement, 'page-frame-content').height,
    ).toBeGreaterThan(sidebar.getBoundingClientRect().height)
    await expect(frame.scrollHeight).toBe(frame.clientHeight)
  },
})
