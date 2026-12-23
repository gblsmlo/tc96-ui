import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordPreview1 as RecordPreview1Block } from '@tc96/blocks/application/record-preview/record-preview-1'
import { expect, screen, userEvent, waitFor, within, fn } from 'storybook/test'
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
import { RecordPreview2 as RecordPreview2Block } from '@tc96/blocks/application/record-preview/record-preview-2'
import { RecordPreview3 as RecordPreview3Block } from '@tc96/blocks/application/record-preview/record-preview-3'
import { recordPreview1DetailsSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-1/details-schema-ui.ts'
import { recordPreview1FinanceSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-1/finance-schema-ui.ts'
import { recordPreview1MatterSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-1/matter-schema-ui.ts'
import { recordPreview1TaskSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-1/task-schema-ui.ts'
import { recordPreview2MatterSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-2/matter-schema-ui.ts'
import { recordPreview2TaskSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-2/task-schema-ui.ts'
import { recordPreview3DocumentDetailsSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-3/document-details-schema-ui.ts'
import { recordPreview3DocumentSchemaPtBr } from '../../../vocabulary/pt-br/blocks/application/record-preview/record-preview-3/document-schema-ui.ts'

const meta = {
  component: RecordPreview1Block,
  parameters: { layout: 'centered' },
  subcomponents: {
    RecordPreview2: RecordPreview2Block,
    RecordPreview3: RecordPreview3Block,
  },
  title: 'Blocks/Application/Record Preview',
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

const dialog = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: 'Protocolar recurso ordinário',
  })

export const GroupsAreCardsInSchemaOrder: RecordPreview1Story = {
  ...recordPreview1Story,
  play: async ({ canvasElement }) => {
    const sheet = await dialog(canvasElement)
    const groups = sheet.querySelectorAll('[data-slot="record-group"]')
    await expect(
      [...groups].map((group) => group.getAttribute('data-variant')),
    ).toEqual(['card', 'card', 'card'])
    await expect(
      within(sheet)
        .getAllByRole('region')
        .map((region) => region.querySelector('h2')?.textContent),
    ).toEqual(['Propriedades', 'Agenda', 'Registro'])
  },
  tags: ['!dev', '!autodocs'],
}

export const EditReportsTheGroupAndField: RecordPreview1Story = {
  ...recordPreview1Story,
  play: async ({ args, canvasElement }) => {
    const sheet = await dialog(canvasElement)
    await userEvent.click(
      within(sheet).getByRole('combobox', { name: /^Prioridade/ }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Baixa' }, { timeout: 3000 }),
    )
    await waitFor(() =>
      expect(args.onValueChange).toHaveBeenCalledWith(
        expect.objectContaining({
          properties: expect.objectContaining({ priority: 'low' }),
          schedule: taskValue.schedule,
        }),
        { field: 'priority', group: 'properties' },
      ),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingKeepsTheGroupLabels: RecordPreview1Story = {
  ...recordPreview1Story,
  args: { ...recordPreview1Story.args, status: 'loading', title: undefined },
  play: async ({ canvasElement }) => {
    const sheet = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Tarefa' },
    )
    await expect(within(sheet).getByText('Prioridade')).toBeVisible()
    await expect(
      sheet.querySelectorAll('[data-slot="record-group"][aria-busy="true"]'),
    ).toHaveLength(3)
    await expect(
      within(sheet).queryByRole('button', { name: 'Ampliar' }),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const NullValueIsNotFound: RecordPreview1Story = {
  ...recordPreview1Story,
  args: { ...recordPreview1Story.args, title: undefined, value: null },
  play: async ({ canvasElement }) => {
    const sheet = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Tarefa' },
    )
    await expect(
      await within(sheet).findByText('Registro não encontrado'),
    ).toBeVisible()
    await expect(sheet.querySelector('[data-slot="record-group"]')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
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

export const TabsSplitTheGroups: RecordPreview2Story = {
  ...recordPreview2Story,
  play: async ({ args, canvasElement }) => {
    const sheet = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Protocolar recurso ordinário' },
    )
    const tabs = within(sheet).getByRole('tablist', { name: 'Seções' })
    await expect(
      within(tabs)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(['Visão geral', 'Atividade', 'Registro'])
    await expect(
      within(sheet)
        .getAllByRole('region')
        .map((region) => region.querySelector('h2')?.textContent),
    ).toEqual(['Propriedades', 'Agenda'])

    await userEvent.click(within(tabs).getByRole('tab', { name: 'Atividade' }))
    await expect(args.onTabChange).toHaveBeenCalledWith('activity')
    await expect(
      within(sheet).getByRole('region', { name: /^Atividade/ }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const MatterSummaryShowsThePartiesAndTheLawsuit: RecordPreview2Story = {
  ...recordPreview2Story,
  args: RecordPreview2Matter.args,
  play: async ({ canvasElement }) => {
    const sheet = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Reclamação trabalhista, Mariana Costa' },
    )
    await expect(
      within(sheet)
        .getAllByRole('region')
        .map((region) => region.querySelector('h2')?.textContent),
    ).toEqual(['Propriedades', 'Partes', 'Informações do processo'])
    const parties = within(sheet).getByRole('region', { name: /^Partes/ })
    await expect(within(parties).getByText('Mariana Costa')).toBeVisible()
    await expect(
      within(parties).getByDisplayValue('TransVale Logística S.A.'),
    ).toBeVisible()
    const lawsuit = within(sheet).getByRole('region', {
      name: /^Informações do processo/,
    })
    await expect(
      within(lawsuit).getByDisplayValue(
        'Juízo da 2ª Vara do Trabalho de São Paulo',
      ),
    ).toBeVisible()
    await expect(
      within(lawsuit).getByDisplayValue('2ª Vara do Trabalho'),
    ).toBeVisible()
    const properties = within(sheet).getByRole('region', {
      name: /^Propriedades/,
    })
    await expect(within(properties).getByText('Sem contrato')).toBeVisible()
    await expect(
      within(properties).getByText('Audiência de instrução e julgamento'),
    ).toBeVisible()
    await expect(within(properties).getByText('Urgente')).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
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

const documentDialog = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', { name })

export const CoverComesBeforeTheGroups: RecordPreview3Story = {
  ...recordPreview3Story,
  play: async ({ canvasElement }) => {
    const sheet = await documentDialog(
      canvasElement,
      'Contrato de honorários.pdf',
    )
    const sections = sheet.querySelectorAll(
      '[data-slot="record-preview-slot"], [data-slot="record-group"]',
    )
    await expect(sections[0]?.getAttribute('data-section')).toBe('cover')
    await expect(
      within(sheet).getByRole('img', {
        name: 'Primeira página do contrato de honorários',
      }),
    ).toBeVisible()
    await expect(
      within(sheet)
        .getAllByRole('region')
        .map((region) => region.querySelector('h2')?.textContent),
    ).toEqual(['Propriedades', 'Agenda', 'Registro'])
    await expect(within(sheet).getByText('Campanha')).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DetailsSwapsThePropertiesGroup: RecordPreview3Story = {
  ...recordPreview3Story,
  args: RecordPreview3Details.args,
  play: async ({ canvasElement }) => {
    const sheet = await documentDialog(
      canvasElement,
      'Contrato de honorários.pdf',
    )
    await expect(
      within(sheet)
        .getAllByRole('region')
        .map((region) => region.querySelector('h2')?.textContent),
    ).toEqual(['Mais informações', 'Agenda', 'Registro'])
  },
  tags: ['!dev', '!autodocs'],
}

export const NoThumbnailShowsTheIcon: RecordPreview3Story = {
  ...recordPreview3Story,
  args: RecordPreview3WithoutThumbnail.args,
  play: async ({ canvasElement }) => {
    const sheet = await documentDialog(
      canvasElement,
      'Contrato de honorários.pdf',
    )
    const cover = sheet.querySelector('[data-slot="record-preview-cover"]')
    await expect(cover?.querySelector('img')).toBeNull()
    await expect(cover?.querySelector('svg')).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingHidesTheCover: RecordPreview3Story = {
  ...recordPreview3Story,
  args: { ...recordPreview3Story.args, status: 'loading', title: undefined },
  play: async ({ canvasElement }) => {
    const sheet = await documentDialog(canvasElement, 'Documento')
    await expect(
      sheet.querySelector('[data-slot="record-preview-cover"]'),
    ).toBeNull()
    await expect(
      sheet.querySelectorAll('[data-slot="record-group"][aria-busy="true"]'),
    ).toHaveLength(3)
  },
  tags: ['!dev', '!autodocs'],
}
