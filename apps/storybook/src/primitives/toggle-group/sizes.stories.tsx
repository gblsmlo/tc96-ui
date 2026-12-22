import { ToggleGroup } from '@tc96/primitives/toggle-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToggleGroup,
  toggleGroupArgs,
} from './toggle-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ToggleGroup/Sizes',
  component: ToggleGroup,
  tags: ['!autodocs'],
  args: { ...toggleGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedToggleGroup {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
