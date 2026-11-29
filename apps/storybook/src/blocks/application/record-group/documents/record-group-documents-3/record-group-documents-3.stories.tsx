import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDocuments3 as RecordGroupDocuments3Block } from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-3'
import { expect, within } from 'storybook/test'
import {
  compareInstallments,
  installmentCatalog,
  installmentFilters,
  installmentLabels,
  installmentLinks,
  installmentSortOptions,
  installmentStatusOf,
} from '../../fixtures/links.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

function InstallmentLinks(controls: Readonly<ShellControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareInstallments,
    fieldOf: installmentStatusOf,
    filters: installmentFilters,
    rows: controls.empty || controls.loading ? [] : installmentLinks,
    sortOptions: installmentSortOptions,
  })

  return (
    <RecordGroupDocuments3Block
      catalog={installmentCatalog}
      labels={installmentLabels}
      links={rows}
      {...shellProps(controls, filter)}
    />
  )
}

const meta = {
  args: shellArgs,
  argTypes: shellArgTypes,
  component: InstallmentLinks,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Documents/RecordGroupDocuments3',
} satisfies Meta<typeof InstallmentLinks>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupDocuments3: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Records tied to this one: each link (id, href, label, an optional `status` and a text meta) is an anchor row with the icon of its kind, record or file, the meta muted and its status as a badge whose tone comes from the catalog the block exports (`createRecordGroupDocuments3Catalog`): Paga `success`, A vencer `warning`, Vencida `danger`. The same arrangement shows an attached document. The header carries the count and the three standard actions, each only with its prop: View all (`onViewAll`), the filter (`filter`) and add (`onAdd`). The block filters nothing: the story keeps the filter state and passes the visible links.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Parcelas/ })
    const links = within(group).getAllByRole('link')

    await expect(group).toHaveAccessibleName('Parcelas 3')
    await expect(
      Array.from(
        group.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual([
      'record-group-view-all',
      'record-group-filter-trigger',
      'button',
    ])
    await expect(links.map((link) => link.textContent)).toEqual([
      'Parcela 110 setPaga',
      'Parcela 210 outVencida',
      'Parcela 310 novA vencer',
    ])
    await expect(
      within(links[1]).getByText('Vencida').closest('[data-slot="badge"]'),
    ).not.toBeNull()
    await expect(links[1]).toHaveAttribute('href', '#/lancamentos/parcela-2')
  },
}
