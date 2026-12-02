import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordProperties2Catalog,
  RecordProperties2,
} from '@tc96/ui/blocks/application/record-properties/record-properties-2'
import {
  taskCatalogLabels,
  taskProperties,
  taskPropertiesLabels,
} from '../fixtures/task-properties.tsx'

const meta = {
  args: {
    ariaLabel: 'Propriedades da tarefa',
    catalog: createRecordProperties2Catalog(taskCatalogLabels),
    items: taskProperties('plain'),
    labels: taskPropertiesLabels,
  },
  component: RecordProperties2,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/RecordProperties2',
} satisfies Meta<typeof RecordProperties2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordProperties2',
}
