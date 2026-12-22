import { Switch } from '@tc96/primitives/switch'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { LabeledSwitch } from './switch-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { onCheckedChange: fn() },
  render: (args) => <LabeledSwitch {...args} />,
})

export const Default = meta.story()
