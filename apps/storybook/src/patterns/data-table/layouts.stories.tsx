import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataTableCanvas } from './data-table-canvas.tsx'
import { dataTableControlArgs } from './data-table-controls.ts'
import { AccountsTable, ComposedDataTable } from './data-table-layouts.tsx'

const meta = {
  decorators: [DataTableCanvas],
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const WithFooter: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} footer />,
}

export const WithPagination: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} pagination />,
}

export const WithDescription: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} description />,
}

export const WithoutSelectionColumn: Story = {
  render: () => (
    <ComposedDataTable {...dataTableControlArgs} selection={false} />
  ),
}

export const WithoutRowClick: Story = {
  render: () => (
    <ComposedDataTable {...dataTableControlArgs} rowClick={false} />
  ),
}

export const ColumnResizing: Story = {
  render: () => <ComposedDataTable {...dataTableControlArgs} resizable />,
}

export const GroupRows: Story = {
  render: () => <AccountsTable />,
}

export const GroupIcon: StoryObj<{ groupIcon: boolean }> = {
  args: { groupIcon: true },
  parameters: { controls: { disable: false, include: ['groupIcon'] } },
  render: ({ groupIcon }) => <AccountsTable groupIcon={groupIcon} />,
}
