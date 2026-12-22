import { Badge } from '@tc96/primitives/badge'
import preview from '../../../.storybook/preview'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
})

export const Default = meta.story()
