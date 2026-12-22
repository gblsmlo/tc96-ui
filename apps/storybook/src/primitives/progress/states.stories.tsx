import { Progress } from '@tc96/primitives/progress'
import preview from '../../../.storybook/preview'
import {
  LabeledProgress,
  ProgressCanvas,
  ProgressStatuses,
  progressArgs,
} from './progress-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Progress/States',
  component: Progress,
  tags: ['!autodocs'],
  decorators: [ProgressCanvas],
  args: progressArgs,
  render: (args) => <LabeledProgress {...args} />,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <ProgressStatuses {...args} />,
})

/** The task has finished; the user can move on. */
export const Complete = meta.story({ args: { value: 100 } })

/** The share is unknown; the user waits with no estimate. */
export const Indeterminate = meta.story({ args: { value: null } })
