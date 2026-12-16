import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '@tc96/primitives/select'
import {
  disabledOptionArgs,
  multipleSelectedArgs,
  renderSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
  selectedArgs,
} from './select-fixtures.tsx'

const meta = {
  title: 'Primitives/Select/States',
  component: Select,
  tags: ['!autodocs'],
  args: selectArgs,
  decorators: [SelectCanvas],
  render: renderSelect,
} satisfies Meta<SelectStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    docs: {
      description: {
        story:
          'The trigger cannot be focused or opened. Say why next to it when the reason is not obvious.',
      },
    },
  },
}

export const Invalid: Story = {
  args: { invalid: true },
  parameters: {
    docs: {
      description: {
        story:
          'The trigger is marked invalid and the error text below it is linked to it. The user can still open the list and pick another option.',
      },
    },
  },
}

export const Open: Story = {
  args: { defaultOpen: true },
  parameters: {
    docs: {
      description: {
        story:
          'The list is open from the start, with no value chosen. The user can pick an option or close the list.',
      },
    },
  },
}

export const Selected: Story = {
  args: selectedArgs,
  parameters: {
    docs: {
      description: {
        story:
          'An option is already chosen and its label fills the trigger. The user can still open the list and change it.',
      },
    },
  },
}

export const MultipleSelected: Story = {
  args: multipleSelectedArgs,
  parameters: {
    docs: {
      description: {
        story:
          'Several options are chosen and the trigger summarizes them. The list stays open while the user adds or removes options.',
      },
    },
  },
}

export const DisabledOption: Story = {
  args: { ...disabledOptionArgs, defaultOpen: true },
  parameters: {
    docs: {
      description: {
        story:
          'One option is dimmed and cannot be chosen. The user can still pick any other option.',
      },
    },
  },
}
