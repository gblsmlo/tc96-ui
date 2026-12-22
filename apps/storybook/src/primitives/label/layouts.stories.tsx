import { Label } from '@tc96/primitives/label'
import preview from '../../../.storybook/preview'
import {
  CaptionedRadioGroup,
  LabelAroundCheckbox,
  LabelBesideSwitch,
  LabelCanvas,
  LabeledInput,
  labelArgs,
} from './label-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Label/Layouts',
  component: Label,
  tags: ['!autodocs'],
  decorators: [LabelCanvas],
  args: labelArgs,
  render: (args) => <LabeledInput {...args} />,
})

/** For a checkbox or radio row, where the whole row is clickable. */
export const CheckboxBeforeText = meta.story({
  args: { children: 'Send me updates' },
  render: (args) => <LabelAroundCheckbox {...args} />,
})

/** For a setting turned on and off at the end of its row. */
export const SwitchOnTheRight = meta.story({
  args: { children: 'Email updates' },
  render: (args) => <LabelBesideSwitch {...args} />,
})

/** For a name over several controls, where no single one owns it. */
export const CaptionAboveRadioGroup = meta.story({
  args: { children: 'Summary frequency' },
  render: (args) => <CaptionedRadioGroup {...args} />,
})
