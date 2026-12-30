import { SingleShell } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { mobile, tablet } from '../page-frame/page-frame-fixtures.tsx'
import {
  SingleShellCanvas,
  singleShellParameters,
} from './single-shell-fixtures.tsx'
import {
  singleShellArgs,
  TaskBody,
  TaskChecklistGroup,
  TaskFooter,
} from './single-shell-harness.tsx'

const meta = preview.meta({
  args: singleShellArgs,
  component: SingleShell,
  decorators: [SingleShellCanvas],
  parameters: singleShellParameters,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Page/SingleShell/Measures',
})

const slot = (root: HTMLElement, name: string) => {
  const element = root.querySelector<HTMLElement>(`[data-slot="${name}"]`)
  if (!element) throw new Error(`The page did not render ${name}.`)
  return element
}

const box = (root: HTMLElement, name: string) =>
  slot(root, name).getBoundingClientRect()

export const SidebarStartsAtTheTopOfThePage = meta.story({
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(sidebar.top).toBe(header.top)
    await expect(header.right).toBeLessThanOrEqual(sidebar.left)
    await expect(sidebar.left - body.right).toBe(40)
    await expect(header.bottom).toBeLessThanOrEqual(body.top)
  },
})

export const FullHeaderCrossesTheSidebar = meta.story({
  args: { headerSpan: 'full' },
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(header.bottom).toBeLessThanOrEqual(sidebar.top)
    await expect(header.left).toBe(
      box(canvasElement, 'page-frame-content').left,
    )
    await expect(header.right).toBe(sidebar.right)
  },
})

export const LeftSidebarSitsBeforeTheHeaderAndTheBody = meta.story({
  args: { sidebarSide: 'left' },
  play: async ({ canvasElement }) => {
    const header = box(canvasElement, 'page-frame-header')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(sidebar.right).toBeLessThanOrEqual(body.left)
    await expect(sidebar.right).toBeLessThanOrEqual(header.left)
    await expect(sidebar.top).toBe(header.top)
  },
})

export const BodyTakesTheWidthOfAnAbsentSidebar = meta.story({
  args: { sidebar: undefined },
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')

    await expect(box(canvasElement, 'page-frame-content').width).toBe(
      frame.width,
    )
    await expect(box(canvasElement, 'page-frame-header').width).toBe(
      frame.width,
    )

    const page = box(canvasElement, 'single-shell')
    await expect(frame.width).toBe(672)
    await expect(frame.left - page.left).toBe(page.right - frame.right)
  },
})

export const FooterCrossesTheEndOfThePage = meta.story({
  args: { footer: <TaskFooter /> },
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const footer = box(canvasElement, 'page-frame-footer')

    await expect(
      box(canvasElement, 'page-frame-content').bottom,
    ).toBeLessThanOrEqual(footer.top)
    await expect(
      box(canvasElement, 'page-frame-sidebar').bottom,
    ).toBeLessThanOrEqual(footer.top)
    await expect(footer.width).toBe(frame.width)
    await expect(footer.bottom).toBe(frame.bottom)
  },
})

export const ChecklistFitsTheBodyWithoutSidewaysScroll = meta.story({
  args: {
    children: (
      <>
        <TaskBody />
        <TaskChecklistGroup />
      </>
    ),
  },
  play: async ({ canvas, canvasElement }) => {
    const viewport = slot(
      slot(canvasElement, 'page-frame-content'),
      'scroll-area-viewport',
    )
    const title = canvas.getByRole('heading', { level: 1 })
    const [checkbox] = await canvas.findAllByRole('checkbox')
    if (!checkbox) throw new Error('The checklist did not render its rows.')

    await expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth)
    await expect(
      Math.abs(
        checkbox.getBoundingClientRect().left -
          title.getBoundingClientRect().left,
      ),
    ).toBeLessThan(1)
  },
})

export const TabletSidebarTakesTheWidthBelowTheBody = meta.story({
  globals: tablet,
  play: async ({ canvasElement }) => {
    const frame = box(canvasElement, 'page-frame')
    const body = box(canvasElement, 'page-frame-content')
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(sidebar.width).toBe(frame.width)
    await expect(body.bottom).toBeLessThanOrEqual(sidebar.top)
  },
})

export const MobileSidebarOnTopSitsBetweenTheHeaderAndTheBody = meta.story({
  args: { sidebarWhenNarrow: 'top' },
  globals: mobile,
  play: async ({ canvasElement }) => {
    const sidebar = box(canvasElement, 'page-frame-sidebar')

    await expect(
      box(canvasElement, 'page-frame-header').bottom,
    ).toBeLessThanOrEqual(sidebar.top)
    await expect(sidebar.bottom).toBeLessThanOrEqual(
      box(canvasElement, 'page-frame-content').top,
    )
  },
})

export const MobileHiddenSidebarIsOutOfView = meta.story({
  args: { sidebarWhenNarrow: 'hidden' },
  globals: mobile,
  play: async ({ canvasElement }) => {
    await expect(slot(canvasElement, 'page-frame-content')).toBeVisible()
    await expect(slot(canvasElement, 'page-frame-sidebar')).not.toBeVisible()
  },
})
