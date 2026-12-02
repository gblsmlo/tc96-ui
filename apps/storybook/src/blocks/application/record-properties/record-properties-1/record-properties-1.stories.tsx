import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordProperties1Catalog,
  RecordProperties1,
} from '@tc96/ui/blocks/application/record-properties/record-properties-1'
import {
  taskCatalogLabels,
  taskProperties,
  taskPropertiesLabels,
} from '../fixtures/task-properties.tsx'

const meta = {
  args: {
    ariaLabel: 'Propriedades da tarefa',
    catalog: createRecordProperties1Catalog(taskCatalogLabels),
    items: taskProperties('plain'),
    labels: taskPropertiesLabels,
  },
  component: RecordProperties1,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/RecordProperties1',
} satisfies Meta<typeof RecordProperties1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordProperties1',
}
