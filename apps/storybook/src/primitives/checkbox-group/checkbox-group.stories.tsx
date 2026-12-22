import { Checkbox } from '@tc96/primitives/checkbox'
import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  checkboxGroupArgs,
  ComposedCheckboxGroup,
} from './checkbox-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CheckboxGroup',
  component: CheckboxGroup,
  subcomponents: { Checkbox },
  tags: ['autodocs'],
  args: { ...checkboxGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedCheckboxGroup {...args} />,
})

export const Default = meta.story()
