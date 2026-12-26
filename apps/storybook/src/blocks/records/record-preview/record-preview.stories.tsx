import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview1 as RecordPreview1Block } from '@tc96/blocks/records/record-preview/record-preview-1'
import { fn } from 'storybook/test'
import {
  detailsPreviewValue,
  financeValue,
  matterGroups,
  matterValue,
  ownerGroups,
  recordPreviewArgs,
  recordPreviewArgTypes,
  StatefulRecordPreview,
  taskValue,
  documentDetailsValue,
  documentThumbnail,
  documentValue,
} from './record-preview-story.tsx'
import { RecordPreview2 as RecordPreview2Block } from '@tc96/blocks/records/record-preview/record-preview-2'
import { RecordPreview3 as RecordPreview3Block } from '@tc96/blocks/records/record-preview/record-preview-3'
import { recordPreview1DetailsSchemaPtBr } from './fixtures/record-preview-1-details-schema-ui-texts.ts'
import { recordPreview1FinanceSchemaPtBr } from './fixtures/record-preview-1-finance-schema-ui-texts.ts'
import { recordPreview1MatterSchemaPtBr } from './fixtures/record-preview-1-matter-schema-ui-texts.ts'
import { recordPreview1TaskSchemaPtBr } from './fixtures/record-preview-1-task-schema-ui-texts.ts'
import { recordPreview2MatterSchemaPtBr } from './fixtures/record-preview-2-matter-schema-ui-texts.ts'
import { recordPreview2TaskSchemaPtBr } from './fixtures/record-preview-2-task-schema-ui-texts.ts'
import { recordPreview3DocumentDetailsSchemaPtBr } from './fixtures/record-preview-3-document-details-schema-ui-texts.ts'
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

export const RecordPreview1Details: RecordPreview1Story = {
  ...recordPreview1Story,
  args: {
    ...recordPreview1Story.args,
    description: undefined,
    schema: recordPreview1DetailsSchemaPtBr,
    title: 'Mariana Costa',
    value: detailsPreviewValue,
  },
  tags: ['!dev'],
}

export const RecordPreview1Finance: RecordPreview1Story = {
  ...recordPreview1Story,
  args: {
    ...recordPreview1Story.args,
    description: 'Contrato de honorários, ação trabalhista',
    groups: {
      entries: { onAdd: () => {}, onItemAction: () => {} },
      info: ownerGroups.info,
    },
    schema: recordPreview1FinanceSchemaPtBr,
    title: 'Contrato 2026/014',
    value: financeValue,
  },
  tags: ['!dev'],
}

export const RecordPreview1Matter: RecordPreview1Story = {
  ...recordPreview1Story,
  args: {
    ...recordPreview1Story.args,
    description: '0001234-56.2026.5.02.0002',
    groups: matterGroups,
    schema: recordPreview1MatterSchemaPtBr,
    title: 'Reclamação trabalhista, Mariana Costa',
    value: matterValue,
  },
  tags: ['!dev'],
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

export const RecordPreview2Matter: RecordPreview2Story = {
  ...recordPreview2Story,
  args: {
    ...recordPreview2Story.args,
    description: '0001234-56.2026.5.02.0002',
    groups: {
      ...matterGroups,
      entries: { onAdd: () => {}, onItemAction: () => {} },
    },
    schema: recordPreview2MatterSchemaPtBr,
    title: 'Reclamação trabalhista, Mariana Costa',
    value: matterValue,
  },
  tags: ['!dev'],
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

export const RecordPreview3Details: RecordPreview3Story = {
  ...recordPreview3Story,
  args: {
    ...recordPreview3Story.args,
    schema: recordPreview3DocumentDetailsSchemaPtBr,
    value: documentDetailsValue,
  },
  tags: ['!dev'],
}

export const RecordPreview3WithoutThumbnail: RecordPreview3Story = {
  ...recordPreview3Story,
  args: {
    ...recordPreview3Story.args,
    cover: { alt: 'Contrato de honorários', src: null },
  },
  tags: ['!dev'],
}
