import { FileTextIcon } from '@phosphor-icons/react'
import { List } from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import preview from '../../../.storybook/preview'
import { ListCanvas, listControls } from './list-fixtures.tsx'

const meta = preview.meta({
  args: {
    description: 'Updated 2 hours ago by Anna',
    icon: <FileTextIcon aria-hidden="true" />,
    title: 'Quarterly report',
  },
  component: List,
  decorators: [ListCanvas],
  parameters: { controls: listControls },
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
