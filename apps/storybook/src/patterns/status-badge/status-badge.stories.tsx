import { StatusBadge } from '@tc96/patterns'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Patterns/StatusBadge',
  component: StatusBadge,
  args: { children: 'Rascunho' },
})

export const Default = meta.story()
