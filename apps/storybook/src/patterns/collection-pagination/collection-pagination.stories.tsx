import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionPagination } from '@tc96/ui/patterns'
import { expect, fn, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import { CollectionPaginationCanvas } from './collection-pagination-canvas.tsx'
import {
  type CollectionPaginationControls,
  collectionPaginationControlArgs,
  collectionPaginationControlArgTypes,
} from './collection-pagination-controls.ts'
import {
  ComposedCollectionPagination,
  PageSizeSelectorAtStartLayout,
  StatefulPagination,
} from './collection-pagination-layouts.tsx'

type CollectionPaginationStoryArgs = CollectionPaginationControls & {
  onPageChange: (page: number) => void
}

const meta = {
  args: { ...collectionPaginationControlArgs, onPageChange: fn() },
  argTypes: collectionPaginationControlArgTypes,
  component: metaComponent(CollectionPagination),
  decorators: [CollectionPaginationCanvas],
  parameters: { layout: 'fullscreen' },
  render: ({ onPageChange, ...controls }) => (
    <ComposedCollectionPagination {...controls} />
  ),
  title: 'Patterns/CollectionPagination',
} satisfies Meta<CollectionPaginationStoryArgs>

export default meta

type Story = StoryObj<CollectionPaginationStoryArgs>

export const Default: Story = {}

export const PageSizeSelectorAtStart: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The rows-per-page selector at the start, then the range beside the page buttons at the end. For a collection whose reader chooses how many records each page holds.',
      },
    },
  },
  render: () => (
    <PageSizeSelectorAtStartLayout {...collectionPaginationControlArgs} />
  ),
}

const describe = (story: string) => ({ docs: { description: { story } } })

export const Contacts: Story = {
  parameters: describe(
    'A contact list of 57 records, 25 per page, on the [Default](?path=/story/patterns-collectionpagination--default) layout, opened on the second page.',
  ),
  render: () => (
    <ComposedCollectionPagination
      {...collectionPaginationControlArgs}
      initialPage={2}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('26–50 de 57')).toBeVisible()
  },
}

export const Documents: Story = {
  parameters: describe(
    'A document library of 240 files, on the [Page Size Selector At Start](?path=/story/patterns-collectionpagination--page-size-selector-at-start) layout: the reader picks 10, 25 or 50 files per page.',
  ),
  render: () => (
    <PageSizeSelectorAtStartLayout
      {...collectionPaginationControlArgs}
      label="Paginação de documentos"
      pageSizeLabel="Documentos por página"
      total={240}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('navigation', {
        name: 'Paginação de documentos',
      }),
    ).toBeVisible()
  },
}

export const EmptySearch: Story = {
  parameters: describe(
    'A contact search that found nothing, on the [Default](?path=/story/patterns-collectionpagination--default) layout: the range reads 0 de 0 and every page button is disabled.',
  ),
  render: () => (
    <ComposedCollectionPagination
      {...collectionPaginationControlArgs}
      total={0}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('0 de 0')).toBeVisible()
  },
}

const slotOf = (canvasElement: HTMLElement, slot: string) => {
  const root = canvasElement.querySelector(`[data-slot="${slot}"]`)
  if (!root) throw new Error(`Missing [data-slot="${slot}"]`)
  return root
}

const pageButton = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement).getByRole('button', { name })

const pageOverCount = (canvasElement: HTMLElement) =>
  slotOf(canvasElement, 'collection-pagination-page')

export const NamesTheNavigation: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={2}
      pageCount={4}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('navigation', { name: 'Paginação de contatos' }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('navigation', { name: 'pagination' }),
    ).toBeNull()
    await expect(pageOverCount(canvasElement)).toHaveTextContent('2 / 4')
    await expect(pageOverCount(canvasElement)).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(args.onPageChange).not.toHaveBeenCalled()
  },
}

export const SummarizesTheVisibleRange: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={1}
      pageCount={3}
      pageSize={25}
      total={57}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const summary = within(canvasElement).getByText('1–25 de 57')

    await expect(summary.tagName).toBe('P')
    await expect(summary).toHaveAttribute('aria-live', 'polite')

    await userEvent.click(pageButton(canvasElement, 'Próxima página'))
    await expect(summary).toHaveTextContent('26–50 de 57')

    await userEvent.click(pageButton(canvasElement, 'Última página'))
    await expect(summary).toHaveTextContent('51–57 de 57')
    await expect(args.onPageChange).toHaveBeenCalledTimes(2)
    await expect(args.onPageChange).toHaveBeenNthCalledWith(1, 2)
    await expect(args.onPageChange).toHaveBeenNthCalledWith(2, 3)
  },
}

export const SummaryNeedsTotalAndPageSize: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <div className="flex flex-col gap-2">
      <StatefulPagination
        label="Paginação só com total"
        onPageChange={onPageChange}
        page={1}
        pageCount={3}
        total={57}
      />
      <StatefulPagination
        label="Paginação só com tamanho"
        onPageChange={onPageChange}
        page={1}
        pageCount={3}
        pageSize={25}
      />
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByRole('navigation')).toHaveLength(2)
    await expect(canvas.queryByText(/ de /)).toBeNull()
    await expect(canvasElement.querySelector('[aria-live]')).toBeNull()
    await expect(args.onPageChange).not.toHaveBeenCalled()
  },
}

export const SummaryReadsZeroOfZero: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={1}
      pageCount={0}
      pageSize={25}
      total={0}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(within(canvasElement).getByText('0 de 0')).toHaveAttribute(
      'aria-live',
      'polite',
    )
    await expect(args.onPageChange).not.toHaveBeenCalled()
  },
}

export const FirstPageDisablesTheStart: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={1}
      pageCount={3}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(pageButton(canvasElement, 'Primeira página')).toBeDisabled()
    await expect(pageButton(canvasElement, 'Página anterior')).toBeDisabled()
    await expect(pageButton(canvasElement, 'Próxima página')).toBeEnabled()
    await expect(pageButton(canvasElement, 'Última página')).toBeEnabled()
    await expect(args.onPageChange).not.toHaveBeenCalled()
  },
}

export const LastPageDisablesTheEnd: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={3}
      pageCount={3}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(pageButton(canvasElement, 'Próxima página')).toBeDisabled()
    await expect(pageButton(canvasElement, 'Última página')).toBeDisabled()
    await expect(pageButton(canvasElement, 'Primeira página')).toBeEnabled()
    await expect(pageButton(canvasElement, 'Página anterior')).toBeEnabled()
    await expect(args.onPageChange).not.toHaveBeenCalled()
  },
}

export const ReportsTheTargetPage: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={3}
      pageCount={5}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(pageButton(canvasElement, 'Próxima página'))
    await userEvent.click(pageButton(canvasElement, 'Página anterior'))
    await userEvent.click(pageButton(canvasElement, 'Última página'))
    await userEvent.click(pageButton(canvasElement, 'Primeira página'))

    await expect(args.onPageChange).toHaveBeenCalledTimes(4)
    await expect(args.onPageChange).toHaveBeenNthCalledWith(1, 4)
    await expect(args.onPageChange).toHaveBeenNthCalledWith(2, 3)
    await expect(args.onPageChange).toHaveBeenNthCalledWith(3, 5)
    await expect(args.onPageChange).toHaveBeenNthCalledWith(4, 1)
    await expect(pageOverCount(canvasElement)).toHaveTextContent('1 / 5')
  },
}

export const ClampsTheOutOfRangePage: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <StatefulPagination
      label="Paginação de contatos"
      onPageChange={onPageChange}
      page={9}
      pageCount={0}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await expect(pageOverCount(canvasElement)).toHaveTextContent('1 / 1')
    for (const name of [
      'Primeira página',
      'Página anterior',
      'Próxima página',
      'Última página',
    ]) {
      await expect(pageButton(canvasElement, name)).toBeDisabled()
    }
    await expect(args.onPageChange).not.toHaveBeenCalled()
  },
}

export const PageSizeSelectorNeedsItsThreeProps: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onPageChange }) => (
    <div className="flex flex-col gap-2">
      <StatefulPagination
        label="Paginação sem rótulo do seletor"
        onPageChange={onPageChange}
        onPageSizeChange={() => undefined}
        page={1}
        pageCount={3}
        pageSizeOptions={[10, 25, 50]}
      />
      <StatefulPagination
        label="Paginação com seletor"
        onPageChange={onPageChange}
        onPageSizeChange={() => undefined}
        page={1}
        pageCount={3}
        pageSize={25}
        pageSizeLabel="Linhas por página"
        pageSizeOptions={[10, 25, 50]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const selectors = canvasElement.querySelectorAll(
      '[data-slot="collection-pagination-page-size"]',
    )
    await expect(selectors).toHaveLength(1)
    await expect(
      within(canvasElement).getByText('Linhas por página'),
    ).toBeVisible()
  },
}
