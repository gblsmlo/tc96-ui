import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordProperties3Catalog,
  RecordProperties3,
} from '@tc96/ui/blocks/application/record-properties/record-properties-3'
import {
  taskCatalogLabels,
  taskProperties,
  taskPropertiesLabels,
} from '../fixtures/task-properties.tsx'

const meta = {
  args: {
    ariaLabel: 'Propriedades da tarefa',
    catalog: createRecordProperties3Catalog(taskCatalogLabels),
    items: taskProperties('badge'),
    labels: taskPropertiesLabels,
  },
  component: RecordProperties3,
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Properties/RecordProperties3',
} satisfies Meta<typeof RecordProperties3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordProperties3',
}
