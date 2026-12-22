import { ToggleGroup } from '@tc96/primitives/toggle-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToggleGroup,
  toggleGroupArgs,
} from './toggle-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ToggleGroup/Variants',
  component: ToggleGroup,
  tags: ['!autodocs'],
  args: { ...toggleGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedToggleGroup {...args} />,
})

/** For a group that stands alone and needs an edge to read as one control. */
export const Outline = meta.story({ args: { variant: 'outline' } })
