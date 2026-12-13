import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListCanvas } from './list-view-canvas.tsx'
import { type ListControls, listControlArgs } from './list-view-controls.ts'
import { PlaygroundList } from './list-view-playground.tsx'

const meta = {
  args: {
    ...listControlArgs,
    description: false,
    leading: false,
    selection: 'checkbox',
    emptyGroupLabel: 'Nenhuma tarefa neste grupo.',
    emptyMessage: 'Nenhuma tarefa para exibir.',
  },
  decorators: [ListCanvas],
  render: (args) => <PlaygroundList {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Default',
} satisfies Meta<ListControls>

export default meta

type Story = StoryObj<ListControls>

export const Default: Story = {}
