import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@tc96/primitives/toggle-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToggleGroup,
  toggleGroupArgs,
} from './toggle-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ToggleGroup',
  component: ToggleGroup,
  subcomponents: { ToggleGroupItem, ToggleGroupSeparator },
  tags: ['autodocs'],
  args: { ...toggleGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedToggleGroup {...args} />,
})

export const Default = meta.story()
