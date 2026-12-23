import { Switch } from '@tc96/primitives/switch'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LabeledSwitch,
  SwitchAtEnd,
  SwitchCard,
  SwitchInField,
  SwitchInRightToLeft,
  SwitchWithDescription,
  switchArgTypes,
  switchControls,
} from './switch-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Switch/Layouts',
  component: Switch,
  tags: ['!autodocs'],
  parameters: { controls: switchControls },
  args: { onCheckedChange: fn() },
  argTypes: switchArgTypes,
  render: (args) => <LabeledSwitch {...args} />,
})

/** When the setting needs a sentence to explain what it does. */
export const DescriptionBelowLabel = meta.story({
  render: (args) => <SwitchWithDescription {...args} />,
})

/** For a list of settings, where the switches line up on one side. */
export const SwitchAfterLabel = meta.story({
  render: (args) => <SwitchAtEnd {...args} />,
})

/** When the place around the switch already says what it turns on. */
export const WithoutLabel = meta.story({
  args: { 'aria-label': 'Email notifications' },
  render: (args) => <Switch {...args} />,
})

/** When the whole block should toggle the setting. */
export const BorderedCard = meta.story({
  render: (args) => <SwitchCard {...args} />,
})

/** When the setting belongs to a form that validates it. */
export const InsideAField = meta.story({
  render: (args) => <SwitchInField {...args} />,
})

/** For a language that reads from right to left. */
export const RightToLeft = meta.story({
  render: (args) => <SwitchInRightToLeft {...args} />,
})
