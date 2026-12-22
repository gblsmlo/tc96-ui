import { Badge } from '@tc96/primitives/badge'
import preview from '../../../.storybook/preview'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Badge/Sizes',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
})

export const Large = meta.story({ args: { size: 'large' } })
