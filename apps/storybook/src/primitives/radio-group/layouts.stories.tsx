import { RadioGroup } from '@tc96/primitives/radio-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  CardRadioGroup,
  ComposedRadioGroup,
  FieldRadioGroup,
  radioGroupArgs,
} from './radio-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/RadioGroup/Layouts',
  component: RadioGroup,
  tags: ['!autodocs'],
  args: { ...radioGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedRadioGroup {...args} />,
})

/** When each option needs a sentence to be chosen well. */
export const DescriptionBelowLabel = meta.story({
  render: (args) => <ComposedRadioGroup {...args} description />,
})

/** When the options are few and each deserves a large target. */
export const BorderedCards = meta.story({
  render: (args) => <CardRadioGroup {...args} />,
})

/** When the choice belongs to a form that validates it. */
export const InsideAField = meta.story({
  render: (args) => <FieldRadioGroup {...args} />,
})
