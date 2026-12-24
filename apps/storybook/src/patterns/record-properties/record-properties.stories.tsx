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
  tags: ['autodocs'],
  title: 'Patterns/RecordProperties',
})

export const Default = meta.story()
