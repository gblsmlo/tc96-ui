import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  checkboxGroupArgs,
  ComposedCheckboxGroup,
  FieldCheckboxGroup,
  NestedPermissions,
} from './checkbox-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CheckboxGroup/Layouts',
  component: CheckboxGroup,
  tags: ['!autodocs'],
  args: { ...checkboxGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedCheckboxGroup {...args} />,
})

/** When the user often wants every option at once. */
export const SelectAllAboveItems = meta.story({
  render: (args) => <ComposedCheckboxGroup {...args} parent />,
})

/** When the group belongs to a form and needs a description. */
export const InsideAField = meta.story({
  render: (args) => <FieldCheckboxGroup {...args} />,
})

/** When some options have options of their own. */
export const NestedGroups = meta.story({
  render: () => <NestedPermissions />,
})
