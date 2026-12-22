import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposedRadioGroup, radioGroupArgs } from './radio-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/RadioGroup',
  component: RadioGroup,
  subcomponents: { Radio },
  tags: ['autodocs'],
  args: { ...radioGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedRadioGroup {...args} />,
})

export const Default = meta.story()
