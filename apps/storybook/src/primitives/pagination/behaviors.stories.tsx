import { Pagination } from '@tc96/primitives/pagination'
import { expect, fn, isInaccessible, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Pages } from './pagination-fixtures.tsx'

const edges = [
  ['Go to previous page', 'Previous'],
  ['Go to next page', 'Next'],
] as const

type PageArgs = { onPageChange?: (page: number) => void }

const meta = preview.meta({
  title: 'Primitives/Pagination/Behaviors',
  component: Pagination,
  tags: ['!autodocs'],
  render: (args) => <Pages {...args} />,
})

export const NamesItsNavigationLandmark = meta.story({
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'pagination' })
    const list = within(nav).getByRole('list')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(6)
  },
})

export const TakesTheLandmarkNameItIsGiven = meta.story({
  args: { 'aria-label': 'Search results pages' },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('navigation', { name: 'pagination' }),
    ).toBeNull()
    await expect(
      canvas.getByRole('navigation', { name: 'Search results pages' }),
    ).toBeVisible()
  },
})

export const NamesThePreviousAndNextLinks = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: 'Previous' })).toBeNull()
    await expect(canvas.queryByRole('link', { name: 'Next' })).toBeNull()
    await expect(
      canvas.getByRole('link', { name: 'Go to previous page' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('link', { name: 'Go to next page' }),
    ).toBeVisible()
  },
})

export const MarksOnlyTheActivePageAsCurrent = meta.story({
  play: async ({ canvas }) => {
    const [first, current, third] = ['1', '2', '3'].map((name) =>
      canvas.getByRole('link', { name }),
    )
    await expect(first).not.toHaveAttribute('aria-current')
    await expect(third).not.toHaveAttribute('aria-current')
    await expect(current).toHaveAttribute('aria-current', 'page')
  },
})

export const HidesTheEllipsisFromAssistiveTechnology = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(5)
    const ellipsis = canvas.getAllByRole('listitem')[4]?.firstElementChild
    await expect(isInaccessible(ellipsis as Element)).toBe(true)
  },
})

export const EllipsisAddsNoTextToTheList = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')[4]).toHaveTextContent(/^$/)
  },
})

export const MarksTheCurrentPageOnAButton = meta.story({
  render: (args) => <Pages {...args} asButtons />,
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link')).toBeNull()
    await expect(canvas.getByRole('button', { name: '2' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  },
})

export const ReportsThePageFromItsButtons = meta
  .type<{ args: PageArgs }>()
  .story({
    args: { onPageChange: fn() },
    render: (args) => <Pages {...args} asButtons />,
    play: async ({ args, canvas, userEvent }) => {
      const third = canvas.getByRole('button', { name: '3' })
      await expect(third).toHaveAttribute('type', 'button')
      await userEvent.click(third)
      await expect(args.onPageChange).toHaveBeenLastCalledWith(3)
      await userEvent.click(
        canvas.getByRole('button', { name: 'Go to previous page' }),
      )
      await expect(args.onPageChange).toHaveBeenCalledTimes(2)
      await expect(args.onPageChange).toHaveBeenLastCalledWith(1)
    },
  })

export const ShowsTheTextBesideTheIcons = meta.story({
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  play: async ({ canvas }) => {
    for (const [name, text] of edges) {
      const link = canvas.getByRole('link', { name })
      await expect(within(link).getByText(text)).toBeVisible()
      const box = link.getBoundingClientRect()
      await expect(box.width).toBeGreaterThan(box.height)
    }
  },
})

export const ShowsOnlyTheIconsOnANarrowScreen = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    for (const [name, text] of edges) {
      const link = canvas.getByRole('link', { name })
      await expect(within(link).getByText(text)).not.toBeVisible()
      const box = link.getBoundingClientRect()
      await expect(box.width).toBe(box.height)
    }
  },
})
