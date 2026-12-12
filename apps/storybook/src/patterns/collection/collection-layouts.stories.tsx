import type { Meta, StoryObj } from '@storybook/react-vite'
import { EntriesCollection } from './fixtures/entries'

const meta = {
  component: EntriesCollection,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[1440px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 700 } },
    layout: 'padded',
  },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/Layouts',
} satisfies Meta<typeof EntriesCollection>

export default meta

type Story = StoryObj<typeof meta>

export const DataTable: Story = {
  args: { layout: 'datatable' },
}

export const DataGrid: Story = {
  args: { layout: 'datagrid' },
}

export const List: Story = {
  args: { layout: 'list' },
}

export const Kanban: Story = {
  args: { layout: 'kanban' },
}

export const Calendar: Story = {
  args: { layout: 'calendar' },
}
