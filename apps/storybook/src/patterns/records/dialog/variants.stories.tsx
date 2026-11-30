import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type RecordDialogControls,
  recordDialogControlArgs,
  recordDialogControlArgTypes,
} from './record-dialog-controls.ts'
import {
  ComposedRecordDialog,
  InlinePropertiesFormation,
  PropertyBarOverBodyFormation,
} from './record-dialog-layouts.tsx'

const meta = {
  args: recordDialogControlArgs,
  argTypes: recordDialogControlArgTypes,
  render: (args) => <ComposedRecordDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Records/RecordDialog/Variants',
} satisfies Meta<RecordDialogControls>

export default meta

type Story = StoryObj<RecordDialogControls>

export const Default: Story = {}

export const Small: Story = {
  args: { size: 'small' },
}

export const Large: Story = {
  args: { size: 'large' },
}

export const Readable: Story = {
  args: { bodyWidth: 'readable', size: 'large', stretchBody: true },
  parameters: {
    docs: {
      description: {
        story:
          'The form in a centered 672px column, which shows at `large` size.',
      },
    },
  },
  render: (args) => (
    <ComposedRecordDialog {...args}>
      <PropertyBarOverBodyFormation />
    </ComposedRecordDialog>
  ),
}

export const Stretch: Story = {
  args: { stretchBody: true },
  parameters: {
    docs: {
      description: {
        story:
          'The body fills the popup, so a child with `mt-auto` sits at the bottom.',
      },
    },
  },
  render: (args) => (
    <ComposedRecordDialog {...args}>
      <InlinePropertiesFormation />
    </ComposedRecordDialog>
  ),
}

export const Disabled: Story = {
  args: { submitDisabled: true },
}

export const ModEnter: Story = {
  args: { submitOnModEnter: true },
  parameters: {
    docs: {
      description: {
        story:
          'Cmd+Enter or Ctrl+Enter submits the form, and the submit button shows the key hint.',
      },
    },
  },
}
