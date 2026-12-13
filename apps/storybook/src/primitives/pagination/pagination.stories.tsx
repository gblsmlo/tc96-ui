import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@tc96/primitives/pagination'
import { expect, fn, isInaccessible, userEvent, within } from 'storybook/test'

const pages = [1, 2, 3] as const

const onPageChange = fn()

interface PagesOptions {
  asButtons?: boolean
  ellipsis?: boolean
  next?: boolean
  pages?: boolean
  previous?: boolean
}

const Pages = ({
  asButtons,
  ellipsis = true,
  next = true,
  pages: showPages = true,
  previous = true,
}: Readonly<PagesOptions>) => {
  const activePage = 2
  const pageTarget = (page: number) =>
    asButtons
      ? {
          onClick: () => onPageChange(page),
          render: (
            <Button
              size="icon"
              variant={page === activePage ? 'outline' : 'ghost'}
            />
          ),
        }
      : { href: `#page-${page}` }
  const edgeTarget = (page: number) =>
    asButtons
      ? {
          onClick: () => onPageChange(page),
          render: <Button size="default" variant="ghost" />,
        }
      : { href: `#page-${page}` }

  return (
    <Pagination>
      <PaginationContent>
        {previous ? (
          <PaginationItem>
            <PaginationPrevious {...edgeTarget(1)} />
          </PaginationItem>
        ) : null}
        {(showPages ? pages : []).map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              isActive={page === activePage || undefined}
              {...pageTarget(page)}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        {ellipsis ? (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        ) : null}
        {next ? (
          <PaginationItem>
            <PaginationNext {...edgeTarget(3)} />
          </PaginationItem>
        ) : null}
      </PaginationContent>
    </Pagination>
  )
}

const meta = {
  beforeEach: () => {
    onPageChange.mockClear()
  },
  component: Pagination,
  parameters: { layout: 'centered' },
  render: () => <Pages />,
  subcomponents: {
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  },
  title: 'Primitives/Pagination',
} satisfies Meta<typeof Pagination>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const nav = canvas.getByRole('navigation', { name: 'pagination' })
    await expect(nav).toHaveAttribute('data-slot', 'pagination')
    const list = within(nav).getByRole('list')
    await expect(list).toHaveAttribute('data-slot', 'pagination-content')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(6)
    const transparent = 'rgba(0, 0, 0, 0)'
    await expect(
      getComputedStyle(canvas.getByRole('link', { name: '1' })).borderTopColor,
    ).toBe(transparent)
    await expect(
      getComputedStyle(canvas.getByRole('link', { name: '2' })).borderTopColor,
    ).not.toBe(transparent)
    await expect(
      canvas.getByRole('link', { name: 'Go to previous page' }),
    ).toHaveAttribute('data-slot', 'pagination-link')
    await expect(
      canvas.getByRole('link', { name: 'Go to next page' }),
    ).toHaveAttribute('data-slot', 'pagination-link')
    await expect(canvas.queryByRole('link', { name: 'Previous' })).toBeNull()
    await expect(canvas.queryByRole('link', { name: 'Next' })).toBeNull()
  },
}

export const NamedLandmark: Story = {
  render: () => (
    <Pagination aria-label="Search results pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#page-1" isActive>
            1
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('navigation', { name: 'Search results pages' }),
    ).toHaveAttribute('data-slot', 'pagination')
    await expect(
      canvas.queryByRole('navigation', { name: 'pagination' }),
    ).toBeNull()
  },
}

export const CurrentPage: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#page-1" isActive={false}>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-3">3</PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [first, current, third] = ['1', '2', '3'].map((name) =>
      canvas.getByRole('link', { name }),
    )
    await expect(current).toHaveAttribute('aria-current', 'page')
    await expect(current).toHaveAttribute('data-active', 'true')
    await expect(first).not.toHaveAttribute('aria-current')
    await expect(first).toHaveAttribute('data-active', 'false')
    await expect(third).not.toHaveAttribute('aria-current')
    await expect(third).not.toHaveAttribute('data-active')
  },
}

export const WithoutEllipsis: Story = {
  render: () => <Pages ellipsis={false} />,
}

export const PagesOnly: Story = {
  render: () => <Pages next={false} previous={false} />,
}

export const PreviousAndNextOnly: Story = {
  render: () => <Pages ellipsis={false} pages={false} />,
}

export const EllipsisHidden: Story = {
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'pagination',
    })
    const ellipsis = nav.querySelector('[data-slot="pagination-ellipsis"]')
    if (!(ellipsis instanceof HTMLElement)) throw new Error('No ellipsis.')
    await expect(isInaccessible(ellipsis)).toBe(true)
    await expect(isInaccessible(within(nav).getByText('More pages'))).toBe(true)
    await expect(
      within(nav).queryAllByRole('img', { name: /more pages/i }),
    ).toEqual([])
    await expect(within(nav).getAllByRole('link')).toHaveLength(5)
  },
}

export const AsButtons: Story = {
  render: () => <Pages asButtons />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('link')).toBeNull()
    const current = canvas.getByRole('button', { name: '2' })
    await expect(current).toHaveAttribute('aria-current', 'page')
    await expect(current).toHaveAttribute('data-slot', 'pagination-link')
    await expect(current).toHaveAttribute('type', 'button')
    await userEvent.click(canvas.getByRole('button', { name: '3' }))
    await expect(onPageChange).toHaveBeenLastCalledWith(3)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Go to previous page' }),
    )
    await expect(onPageChange).toHaveBeenLastCalledWith(1)
    await expect(onPageChange).toHaveBeenCalledTimes(2)
  },
}

export const TextFromSm: Story = {
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [name, text] of [
      ['Go to previous page', 'Previous'],
      ['Go to next page', 'Next'],
    ] as const) {
      const link = canvas.getByRole('link', { name })
      await expect(within(link).getByText(text)).toBeVisible()
      const box = link.getBoundingClientRect()
      await expect(box.width).toBeGreaterThan(box.height)
    }
  },
}

export const IconOnlyBelowSm: Story = {
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const [name, text] of [
      ['Go to previous page', 'Previous'],
      ['Go to next page', 'Next'],
    ] as const) {
      const link = canvas.getByRole('link', { name })
      await expect(within(link).getByText(text)).not.toBeVisible()
      const box = link.getBoundingClientRect()
      await expect(box.width).toBe(box.height)
    }
  },
}
