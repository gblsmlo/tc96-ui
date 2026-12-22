import { ToggleGroup } from '@tc96/primitives/toggle-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToggleGroup,
  FormattingToolbar,
  toggleGroupArgs,
} from './toggle-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ToggleGroup/Layouts',
  component: ToggleGroup,
  tags: ['!autodocs'],
  args: { ...toggleGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedToggleGroup {...args} />,
})

/** When an icon alone does not say what each option does. */
export const IconBeforeLabel = meta.story({
  render: (args) => <ComposedToggleGroup {...args} text />,
})

/** When the options have no well-known icon. */
export const WithoutIcon = meta.story({
  render: (args) => <ComposedToggleGroup {...args} icons={false} />,
})

/** When the items need a visible boundary between them. */
export const SeparatorsBetweenItems = meta.story({
  render: (args) => <ComposedToggleGroup {...args} separators />,
})

/** For a narrow column, such as a side tool rail. */
export const StackedItems = meta.story({
  args: { orientation: 'vertical', variant: 'outline' },
})

/** When each icon needs a hint with its name and keyboard shortcut. */
export const TooltipOnEachItem = meta.story({
  args: {
    'aria-label': 'Text formatting',
    defaultValue: ['bold'],
    multiple: true,
  },
  render: (args) => <FormattingToolbar {...args} />,
})
