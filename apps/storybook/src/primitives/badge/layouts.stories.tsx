import { Badge } from '@tc96/primitives/badge'
import preview from '../../../.storybook/preview'
import { badgeArgs, LabelWithIcon } from './badge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Badge/Layouts',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
})

/** When an icon makes the status quicker to scan. */
export const IconBeforeLabel = meta.story({
  args: { children: <LabelWithIcon /> },
})
