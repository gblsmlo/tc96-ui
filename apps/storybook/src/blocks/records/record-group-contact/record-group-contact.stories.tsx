import { RecordGroupView } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  contactSchema,
  mainContact,
} from './fixtures/record-group-contact-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: RecordGroupView,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
})

/** For the person behind a record, followed by each way to reach them. */
export const RecordGroupContact1 = meta.story({
  args: {
    count: false,
    onAdd: fn(),
    onItemOpen: fn(),
    schema: contactSchema,
    value: mainContact,
    variant: 'card',
  },
  name: 'RecordGroupContact1',
})
