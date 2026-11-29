import type { Meta, StoryObj } from '@storybook/react-vite'
import type { RecordGroupVariant } from '@tc96/ui/patterns'
import { RecordGroupCanvas } from './record-group-canvas.tsx'
import {
  type RecordGroupControls,
  recordGroupControlArgs,
  recordGroupControlArgTypes,
  recordGroupVariants,
} from './record-group-controls.ts'
import { ComposedRecordGroup } from './record-group-layouts.tsx'

const excludedControls = [
  'actionsAlign',
  'chevron',
  'collapsible',
  'defaultOpen',
  'empty',
  'footer',
  'variant',
]

const variantTitles: Record<RecordGroupVariant, string> = {
  card: 'Card',
  inset: 'Inset',
  plain: 'Plain',
}

const meta = {
  args: { ...recordGroupControlArgs, footer: false },
  argTypes: recordGroupControlArgTypes,
  decorators: [RecordGroupCanvas],
  parameters: {
    controls: { exclude: excludedControls },
  },
  render: (args) => <ComposedRecordGroup {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Records/Group/Stories',
} satisfies Meta<RecordGroupControls>

export default meta

type Story = StoryObj<RecordGroupControls>

export const Variants: Story = {
  parameters: {
    controls: { exclude: [...excludedControls, 'title'] },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      {recordGroupVariants.map((variant) => (
        <ComposedRecordGroup
          {...args}
          key={variant}
          title={variantTitles[variant]}
          variant={variant}
        />
      ))}
    </div>
  ),
}

export const Empty: Story = {
  args: { empty: true },
}

export const Loading: Story = {
  args: { loading: true },
}
