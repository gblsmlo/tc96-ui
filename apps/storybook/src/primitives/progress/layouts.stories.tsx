import { Progress } from '@tc96/primitives/progress'
import preview from '../../../.storybook/preview'
import {
  ProgressCanvas,
  ProgressWithValueBesideTrack,
  ProgressWithoutValue,
  progressArgs,
} from './progress-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Progress/Layouts',
  component: Progress,
  tags: ['!autodocs'],
  decorators: [ProgressCanvas],
  args: progressArgs,
})

/** When the text around the bar already says what is running. */
export const WithoutLabelAndValue = meta.story({
  args: { 'aria-label': 'Upload progress' },
})

/** When the exact figure does not matter to the user. */
export const WithoutValue = meta.story({
  render: (args) => <ProgressWithoutValue {...args} />,
})

/** When rows are tight and the figure reads at the end of the bar. */
export const ValueBesideTrack = meta.story({
  render: (args) => <ProgressWithValueBesideTrack {...args} />,
})
