import { Switch } from '@tc96/primitives/switch'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledSwitch,
  switchArgTypes,
  switchControls,
} from './switch-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Switch/States',
  component: Switch,
  tags: ['!autodocs'],
  parameters: { controls: switchControls },
  args: { onCheckedChange: fn() },
  argTypes: switchArgTypes,
  render: (args) => <LabeledSwitch {...args} />,
})

/** The setting is on; the user turns it off. */
export const Checked = meta.story({ args: { defaultChecked: true } })

/** The setting is not available; the user cannot focus or change it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The setting is fixed; the user can focus it but not change it. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The choice was rejected; the user changes it. */
export const Invalid = meta.story({ args: { 'aria-invalid': true } })
