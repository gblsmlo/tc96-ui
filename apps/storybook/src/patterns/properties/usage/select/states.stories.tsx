import { SelectProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  selectArgs,
  selectArgTypes,
  SelectCanvas,
  type SelectControls,
  ComposedSelect,
} from './select-fixtures'

const meta = preview.type<{ args: SelectControls }>().meta({
  args: selectArgs,
  argTypes: selectArgTypes,
  component: metaComponent<SelectControls>(SelectProperty),
  decorators: [SelectCanvas],
  render: (args) => <ComposedSelect {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/SelectProperty/States',
})

/** Nothing chosen yet; the placeholder stands in. */
export const Empty = meta.story({ args: { value: 'none' } })

/** The value with no list to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The list does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
