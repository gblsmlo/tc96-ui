import { RecordProperties } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  recordPropertiesArgs,
  RecordPropertiesCanvas,
} from './fixtures/task-properties.tsx'

const meta = preview.meta({
  args: { ...recordPropertiesArgs, onValueChange: fn() },
  component: RecordProperties,
  decorators: [RecordPropertiesCanvas],
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Patterns/RecordProperties/States',
})

/** The values can be read and copied, and none opens its editor. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The labels can be read while the values arrive. */
export const Loading = meta.story({ args: { loading: true } })
