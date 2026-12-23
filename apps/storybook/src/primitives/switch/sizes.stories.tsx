import { Switch } from '@tc96/primitives/switch'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledSwitch,
  smallSwitchClassName,
  SwitchSizeRow,
  switchArgTypes,
  switchControls,
} from './switch-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Switch/Sizes',
  component: Switch,
  tags: ['!autodocs'],
  parameters: { controls: switchControls },
  args: { onCheckedChange: fn() },
  argTypes: switchArgTypes,
  render: (args) => <LabeledSwitch {...args} />,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <SwitchSizeRow {...args} />,
})

export const Small = meta.story({ args: { className: smallSwitchClassName } })
