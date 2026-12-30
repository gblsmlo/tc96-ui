import { StatusBadge } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { statusBadgeControls } from './status-badge-fixtures'

const meta = preview.meta({
  title: 'Patterns/StatusBadge/Variants',
  component: StatusBadge,
  parameters: { controls: statusBadgeControls },
  tags: ['!autodocs'],
  args: { children: 'Rascunho' },
})

/** For work not started yet. */
export const Plan = meta.story({
  args: { status: 'plan', children: 'Planejado' },
})

/** For work in progress. */
export const Run = meta.story({
  args: { status: 'run', children: 'Executando' },
})

/** For work that ended well. */
export const Success = meta.story({
  args: { status: 'success', children: 'Sucesso' },
})

/** For work that needs attention. */
export const Warning = meta.story({
  args: { status: 'warning', children: 'Pendente' },
})

/** For work that failed. */
export const Error = meta.story({
  args: { status: 'error', children: 'Falhou' },
})
