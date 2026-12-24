import { List } from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import preview from '../../../.storybook/preview'
import { ListCanvas, listArgs, listParameters } from './list-fixtures.tsx'

const meta = preview.meta({
  args: listArgs,
  component: List,
  decorators: [ListCanvas],
  parameters: listParameters,
  tags: ['!autodocs'],
  title: 'Patterns/List/States',
})

/** The option of this row is chosen; the user can still take it back. */
export const Checked = meta.story({
  args: {
    actions: <Checkbox defaultChecked />,
    render: (props) => (
      // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the Checkbox in actions is the control
      <label {...props} />
    ),
  },
})
