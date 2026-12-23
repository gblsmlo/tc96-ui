import { Switch } from '@tc96/primitives/switch'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  SwitchPlayground,
  switchArgTypes,
  switchControls,
} from './switch-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: { controls: switchControls },
  args: {
    'aria-invalid': false,
    defaultChecked: false,
    disabled: false,
    onCheckedChange: fn(),
    readOnly: false,
  },
  argTypes: switchArgTypes,
  render: (args) => <SwitchPlayground {...args} />,
})

export const Default = meta.story()
