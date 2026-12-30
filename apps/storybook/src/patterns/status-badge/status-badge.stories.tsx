import { StatusBadge } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { statusBadgeControls } from './status-badge-fixtures'

const meta = preview.meta({
  title: 'Patterns/StatusBadge',
  component: StatusBadge,
  parameters: { controls: statusBadgeControls },
  args: { children: 'Rascunho' },
})

export const Default = meta.story()
