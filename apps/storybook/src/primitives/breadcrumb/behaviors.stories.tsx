import { Breadcrumb } from '@tc96/primitives/breadcrumb'
import { expect, fn, isInaccessible, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  BreadcrumbTrail,
  type BreadcrumbTrailProps,
  NarrowBreadcrumbTrail,
} from './breadcrumb-fixtures.tsx'

const meta = preview.type<{ args: BreadcrumbTrailProps }>().meta({
  title: 'Primitives/Breadcrumb/Behaviors',
  component: Breadcrumb,
  tags: ['!autodocs'],
  render: (args) => <BreadcrumbTrail {...args} />,
})

const closeMenu = async (user: {
  keyboard: (text: string) => Promise<unknown>
}) => {
  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const ListsLevelsInABreadcrumbLandmark = meta.story({
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'breadcrumb' })
    const list = canvas.getByRole('list')
    await expect(nav).toContainElement(list)
    await expect(list.tagName).toBe('OL')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5)
  },
})

export const UsesTheGivenLabelInsteadOfBreadcrumb = meta.story({
  args: { 'aria-label': 'Folder path' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('navigation', { name: 'Folder path' }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('navigation', { name: 'breadcrumb' }),
    ).toBeNull()
  },
})

export const MarksOnlyTheCurrentPage = meta.story({
  play: async ({ canvas }) => {
    const page = canvas.getByText('Annual report')
    await expect(page).toHaveAttribute('aria-current', 'page')
    await expect(
      canvas.queryByRole('link', { name: 'Annual report' }),
    ).toBeNull()
    const links = canvas.getAllByRole('link')
    await expect(links).toHaveLength(4)
    for (const link of links) {
      await expect(link).not.toHaveAttribute('aria-current')
    }
  },
})

export const SeparatorsAreHiddenFromAssistiveTechnology = meta.story({
  render: (args) => <BreadcrumbTrail {...args} separator="/" />,
  play: async ({ canvas }) => {
    const hidden = canvas.getAllByText('/').map(isInaccessible)
    await expect(hidden).toEqual([true, true, true, true])
  },
})

export const EllipsisIsHiddenFromAssistiveTechnology = meta.story({
  render: (args) => <BreadcrumbTrail {...args} collapsed="ellipsis" />,
  play: async ({ canvas }) => {
    await expect(isInaccessible(canvas.getByText('More'))).toBe(true)
  },
})

export const EllipsisMenuListsTheHiddenLevels = meta.story({
  render: (args) => <BreadcrumbTrail {...args} collapsed="menu" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show 2 more levels' }),
    )
    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await expect(
      screen.getByRole('menuitem', { name: 'Documents' }),
    ).toBeVisible()
    await expect(
      screen.getByRole('menuitem', { name: 'Finance' }),
    ).toBeVisible()
    await closeMenu(userEvent)
  },
})

export const ButtonLevelsReportTheLevelClicked = meta.story({
  args: { onNavigate: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole('link')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Reports' }))
    await expect(args.onNavigate).toHaveBeenLastCalledWith(
      '#/documents/finance/reports',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Home' }))
    await expect(args.onNavigate).toHaveBeenCalledTimes(2)
    await expect(args.onNavigate).toHaveBeenLastCalledWith('#/')
  },
})

export const TabVisitsLevelsInOrder = meta.story({
  play: async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: 'breadcrumb' })
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    const levels = ['Home', 'Documents', 'Finance', 'Reports']
    const visited: Array<string | null | undefined> = []
    for (const _level of levels) {
      await userEvent.tab()
      visited.push(document.activeElement?.textContent)
    }
    await userEvent.tab()
    await expect(nav.contains(document.activeElement)).toBe(false)
    await expect(visited).toEqual(levels)
  },
})

export const WrapsOntoSeveralLinesWhenNarrow = meta.story({
  render: (args) => <NarrowBreadcrumbTrail {...args} />,
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list')
    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth)
    const [first] = canvas.getAllByRole('listitem')
    if (!first) throw new Error('No item.')
    await expect(list.getBoundingClientRect().height).toBeGreaterThan(
      first.getBoundingClientRect().height * 2,
    )
  },
})
