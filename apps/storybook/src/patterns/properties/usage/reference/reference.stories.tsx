import type { Meta, StoryObj } from '@storybook/react-vite'
import { ReferenceCanvas } from './reference-canvas.tsx'
import {
  type ReferenceControls,
  referenceControlArgs,
  referenceControlArgTypes,
} from './reference-controls.ts'
import { ComposedReference } from './reference-layouts.tsx'

const meta = {
  args: referenceControlArgs,
  argTypes: referenceControlArgTypes,
  decorators: [ReferenceCanvas],
  render: (args) => <ComposedReference {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/Usage/Reference',
} satisfies Meta<ReferenceControls>

export default meta

type Story = StoryObj<ReferenceControls>

export const Reference: Story = { name: 'Reference' }
