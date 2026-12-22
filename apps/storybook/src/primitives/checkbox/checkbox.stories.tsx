import { Checkbox } from '@tc96/primitives/checkbox'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  type CheckboxStoryArgs,
  checkboxArgs,
  LabeledCheckbox,
} from './checkbox-fixtures.tsx'

const meta = preview.type<{ args: CheckboxStoryArgs }>().meta({
  title: 'Primitives/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { ...checkboxArgs, onCheckedChange: fn() },
  argTypes: { render: { control: false } },
  render: (args) => <LabeledCheckbox {...args} />,
})

export const Default = meta.story()
