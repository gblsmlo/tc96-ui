import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type LegalControls,
  legalControlArgs,
  legalControlArgTypes,
} from './legal-controls.ts'
import { ComposedLegal } from './legal-layouts.tsx'

const meta = {
  args: legalControlArgs,
  argTypes: legalControlArgTypes,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedLegal {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Data/Legal/Playground',
} satisfies Meta<LegalControls>

export default meta

type Story = StoryObj<LegalControls>

export const Playground: Story = {}
