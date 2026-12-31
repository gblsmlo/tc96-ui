import { RecordGroupView } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  infoSchema,
  infoValue,
  teamMembers,
} from './fixtures/record-group-info-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: RecordGroupView,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
})

/** For who created a record and when, with the ID ready to copy. */
export const RecordGroupInfo1 = meta.story({
  args: {
    options: { createdBy: teamMembers },
    schema: infoSchema,
    timeZone: 'America/Sao_Paulo',
    value: infoValue,
    variant: 'card',
  },
  name: 'RecordGroupInfo1',
})
