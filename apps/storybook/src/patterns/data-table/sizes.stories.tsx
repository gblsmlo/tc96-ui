import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataTableCanvas } from './data-table-canvas.tsx'
import {
  type DataTableControls,
  dataTableControlArgs,
} from './data-table-controls.ts'
import { PlaygroundDataTable } from './data-table-playground.tsx'

const taskArgs: DataTableControls = {
  ...dataTableControlArgs,
  emptyMessage: 'Nenhuma tarefa para exibir.',
}

const meta = {
  decorators: [DataTableCanvas],
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/DataTable/Sizes',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Medium: Story = {
  render: () => <PlaygroundDataTable {...taskArgs} density="medium" />,
}

export const Compact: Story = {
  render: () => <PlaygroundDataTable {...taskArgs} density="compact" />,
}

export const Comfortable: Story = {
  render: () => <PlaygroundDataTable {...taskArgs} density="comfortable" />,
}
