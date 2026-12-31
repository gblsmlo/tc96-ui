import { RecordGroupView } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'
import {
  associationsIcons,
  associationsSchema,
  leadAssociations,
} from './fixtures/record-group-associations-1.ts'

/** One part of a record as a titled group: its values, its people, its files or what is linked to it. */
const meta = preview.meta({
  component: RecordGroupView,
  decorators: [inRecordGroupCanvas],
  parameters: { controls: { include: ['variant'] }, layout: 'padded' },
  title: 'Blocks/Records/Record Group',
})

/** For what a record relates to, with a subgroup per kind and an add button that asks which kind. */
export const RecordGroupAssociations1 = meta.story({
  args: {
    icons: associationsIcons,
    onAdd: fn(),
    onItemOpen: fn(),
    schema: associationsSchema,
    value: leadAssociations,
    variant: 'card',
  },
  name: 'RecordGroupAssociations1',
})
