import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListCanvas } from './list-view-canvas.tsx'
import { defaultListArgs, type ListControls } from './list-view-controls.ts'
import { PlaygroundList } from './list-view-playground.tsx'

const meta = {
  args: defaultListArgs,
  decorators: [ListCanvas],
  render: (args) => <PlaygroundList {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Default',
} satisfies Meta<ListControls>

export default meta

type Story = StoryObj<ListControls>

export const Default: Story = {}
