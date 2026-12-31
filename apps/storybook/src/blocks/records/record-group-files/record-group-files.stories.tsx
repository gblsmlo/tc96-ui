import { RecordGroupView } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  documentsIcons,
  documentsSchema,
  personDocuments,
} from './fixtures/record-group-files-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: RecordGroupView,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
})

/** For the documents of a record, one row per file with its date. */
export const RecordGroupFiles1 = meta.story({
  args: {
    icons: documentsIcons,
    onAdd: fn(),
    onItemOpen: fn(),
    schema: documentsSchema,
    value: personDocuments,
    variant: 'card',
  },
  name: 'RecordGroupFiles1',
})
