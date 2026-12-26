import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview1 as RecordPreview1Block } from '@tc96/blocks/records/record-preview/record-preview-1'
import { fn } from 'storybook/test'
import {
  ownerGroups,
  recordPreviewArgs,
  recordPreviewArgTypes,
  StatefulRecordPreview,
  taskValue,
  documentThumbnail,
  documentValue,
} from './record-preview-story.tsx'
import { RecordPreview2 as RecordPreview2Block } from '@tc96/blocks/records/record-preview/record-preview-2'
import { RecordPreview3 as RecordPreview3Block } from '@tc96/blocks/records/record-preview/record-preview-3'
import { recordPreview1TaskSchemaPtBr } from './fixtures/record-preview-1-task-schema-ui-texts.ts'
import { recordPreview2TaskSchemaPtBr } from './fixtures/record-preview-2-task-schema-ui-texts.ts'
import { recordPreview3DocumentSchemaPtBr } from './fixtures/record-preview-3-document-schema-ui-texts.ts'

const meta = {
  component: RecordPreview1Block,
  parameters: { layout: 'centered' },
  subcomponents: {
    RecordPreview2: RecordPreview2Block,
    RecordPreview3: RecordPreview3Block,
  },
  title: 'Blocks/Records/Record Preview',
} satisfies Meta<typeof RecordPreview1Block>

export default meta

type RecordPreview1Story = StoryObj<typeof RecordPreview1Block>

const recordPreview1Story = {
  args: {
    ...recordPreviewArgs,
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: ownerGroups,
    schema: recordPreview1TaskSchemaPtBr,
    title: 'Protocolar recurso ordinário',
    value: taskValue,
  },
  argTypes: recordPreviewArgTypes,
  render: (args) => (
    <StatefulRecordPreview args={args} block={RecordPreview1Block} />
  ),
} satisfies RecordPreview1Story

export const RecordPreview1: RecordPreview1Story = {
  ...recordPreview1Story,
  name: 'RecordPreview1',
}

type RecordPreview2Story = StoryObj<typeof RecordPreview2Block>

const recordPreview2Story = {
  args: {
    ...recordPreviewArgs,
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: ownerGroups,
    onTabChange: fn(),
    schema: recordPreview2TaskSchemaPtBr,
    title: 'Protocolar recurso ordinário',
    value: taskValue,
  },
  argTypes: recordPreviewArgTypes,
  render: (args) => (
    <StatefulRecordPreview args={args} block={RecordPreview2Block} />
  ),
} satisfies RecordPreview2Story

export const RecordPreview2: RecordPreview2Story = {
  ...recordPreview2Story,
  name: 'RecordPreview2',
}

type RecordPreview3Story = StoryObj<typeof RecordPreview3Block>

const recordPreview3Story = {
  args: {
    ...recordPreviewArgs,
    cover: {
      alt: 'Primeira página do contrato de honorários',
      src: documentThumbnail,
    },
    description: 'PDF, 12 páginas',
    groups: ownerGroups,
    schema: recordPreview3DocumentSchemaPtBr,
    title: 'Contrato de honorários.pdf',
    value: documentValue,
  },
  argTypes: { ...recordPreviewArgTypes, cover: { control: false } },
  render: (args) => (
    <StatefulRecordPreview args={args} block={RecordPreview3Block} />
  ),
} satisfies RecordPreview3Story

export const RecordPreview3: RecordPreview3Story = {
  ...recordPreview3Story,
  name: 'RecordPreview3',
}
