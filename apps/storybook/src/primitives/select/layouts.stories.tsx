import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '@tc96/primitives/select'
import {
  FieldSelect,
  renderSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = {
  title: 'Primitives/Select/Layouts',
  component: Select,
  tags: ['!autodocs'],
  args: selectArgs,
  decorators: [SelectCanvas],
  render: renderSelect,
} satisfies Meta<SelectStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const WithoutLabel: Story = {
  args: { label: '' },
  parameters: {
    docs: {
      description: {
        story:
          'No visible label above the trigger; the trigger carries an `aria-label` as its name. Choose it where the surrounding design already names the field, such as a toolbar.',
      },
    },
  },
}

export const IconBeforeValue: Story = {
  args: { icon: true },
  parameters: {
    docs: {
      description: {
        story:
          'A decorative icon sits before the value, inside the trigger. Choose it when the icon helps tell this select apart from its neighbours.',
      },
    },
  },
}

export const OptionsInGroups: Story = {
  args: { defaultOpen: true, groups: true },
  parameters: {
    docs: {
      description: {
        story:
          'Options sit under group labels, separated by a rule. Choose it when the list is long and its options fall into named sets.',
      },
    },
  },
}

export const InField: Story = {
  render: () => <FieldSelect />,
  parameters: {
    docs: {
      description: {
        story:
          'The label above the trigger, a description and an error line below it come from `Field`. Choose it in a form, where the field owns its label, hint and error.',
      },
    },
  },
}
