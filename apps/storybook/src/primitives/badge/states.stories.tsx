import { Badge } from '@tc96/primitives/badge'
import preview from '../../../.storybook/preview'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Badge/States',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
})

/** A badge rendered as a button that is not available: the user cannot focus or press it. */
export const Disabled = meta.story({
  render: (args) => (
    <Badge {...args} render={<button disabled type="button" />} />
  ),
})
