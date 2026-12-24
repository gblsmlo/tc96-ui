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
  title: 'Patterns/RecordProperties/Variants',
})

/** For values the reader compares by color, such as a status and a priority. */
export const Badge = meta.story({ args: { variant: 'badge' } })
