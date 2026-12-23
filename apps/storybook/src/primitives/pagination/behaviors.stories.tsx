import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@tc96/primitives/pagination'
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

export const TakesThePreviousAndNextTextsItIsGiven = meta.story({
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious aria-label="Ir para a página anterior" href="#1">
            Anterior
          </PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext aria-label="Ir para a próxima página" href="#3">
            Próxima
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'Ir para a página anterior' }),
    ).toHaveTextContent(/^Anterior$/)
    await expect(
      canvas.getByRole('link', { name: 'Ir para a próxima página' }),
    ).toHaveTextContent(/^Próxima$/)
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

export const KeepsItsLookOnARenderedElement = meta.story({
  render: (args) => (
    <>
      <Pages {...args} aria-label="Links" />
      <Pages {...args} aria-label="Rendered links" asRenderedLinks />
    </>
  ),
  play: async ({ canvas }) => {
    const [link, rendered] = ['Links', 'Rendered links'].map((name) =>
      within(canvas.getByRole('navigation', { name }))
        .getByRole('link', { name: '2' })
        .getBoundingClientRect(),
    )
    await expect(rendered?.width).toBe(link?.width)
    await expect(rendered?.height).toBe(link?.height)
  },
})

export const ADisabledLinkGoesNowhere = meta.story({
  render: (args) => <Pages {...args} firstPage />,
  play: async ({ canvas, userEvent }) => {
    const previous = canvas.getByRole('link', { name: 'Go to previous page' })
    await expect(previous).toHaveAttribute('aria-disabled', 'true')
    await expect(previous).not.toHaveAttribute('href')
    await userEvent.tab()
    await expect(previous).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: '1' })).toHaveFocus()
  },
})

export const ADisabledButtonReportsNoPage = meta
  .type<{ args: PageArgs }>()
  .story({
    args: { onPageChange: fn() },
    render: (args) => <Pages {...args} asButtons firstPage />,
    play: async ({ args, canvas, userEvent }) => {
      const previous = canvas.getByRole('button', {
        name: 'Go to previous page',
      })
      await expect(previous).toHaveAttribute('aria-disabled', 'true')
      await userEvent.tab()
      await expect(previous).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await expect(args.onPageChange).not.toHaveBeenCalled()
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
