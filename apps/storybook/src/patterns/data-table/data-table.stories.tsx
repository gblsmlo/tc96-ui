import type { StoryObj } from '@storybook/react-vite'
import {
  DataTable,
  DataTableCell,
  DataTableColumnsSubmenu,
  DataTableDescription,
  DataTableExpandToggle,
  DataTableTitle,
  DataTableTitleCell,
} from '@tc96/ui/patterns'
import { DataTableCanvas } from './data-table-canvas.tsx'
import {
  type DataTableControls,
  type DataTableStoryMeta,
  dataTableControlArgs,
  dataTableControlArgTypes,
} from './data-table-controls.ts'
import { PlaygroundDataTable } from './data-table-playground.tsx'

const meta = {
  args: {
    ...dataTableControlArgs,
    emptyMessage: 'Nenhuma tarefa para exibir.',
  },
  argTypes: {
    ...dataTableControlArgTypes,
    footer: {
      control: 'boolean',
      description:
        'Gives Tarefa and Estimativa `meta.aggregations`, which adds the footer with a count and a sum.',
    },
  },
  component: DataTable,
  decorators: [DataTableCanvas],
  parameters: {
    controls: {
      exclude: ['empty', 'loading', 'resizable', 'selectedRow'],
    },
  },
  render: (args: DataTableControls) => <PlaygroundDataTable {...args} />,
  subcomponents: {
    DataTableCell,
    DataTableColumnsSubmenu,
    DataTableDescription,
    DataTableExpandToggle,
    DataTableTitle,
    DataTableTitleCell,
  },
  title: 'Patterns/DataTable',
} satisfies DataTableStoryMeta<DataTableControls>

export default meta

type Story = StoryObj<DataTableControls>

export const Default: Story = {
  tags: ['!dev', '!test'],
}
