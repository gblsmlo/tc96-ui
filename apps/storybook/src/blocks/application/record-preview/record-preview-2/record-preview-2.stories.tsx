import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  recordPreview2MatterSchema,
  RecordPreview2,
  recordPreview2TaskSchema,
} from '@tc96/blocks/application/record-preview/record-preview-2'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  matterGroups,
  matterValue,
  ownerGroups,
  recordPreviewArgs,
  recordPreviewArgTypes,
  statefulRender,
  taskValue,
} from '../record-preview-story.tsx'

const meta = {
  args: {
    ...recordPreviewArgs,
    description: 'Recurso ordinário contra a sentença da 2ª Vara do Trabalho.',
    groups: ownerGroups,
    onTabChange: fn(),
    schema: recordPreview2TaskSchema,
    title: 'Protocolar recurso ordinário',
    value: taskValue,
  },
  argTypes: recordPreviewArgTypes,
  component: RecordPreview2,
  parameters: { layout: 'centered' },
  render: statefulRender(RecordPreview2),
  title: 'Blocks/Application/Record Preview/RecordPreview2',
} satisfies Meta<typeof RecordPreview2>

export default meta

type Story = StoryObj<typeof meta>

export const Task: Story = {}

export const Matter: Story = {
  args: {
    description: '0001234-56.2026.5.02.0002',
    groups: {
      ...matterGroups,
      entries: { onAdd: () => {}, onItemAction: () => {} },
    },
    schema: recordPreview2MatterSchema,
    title: 'Reclamação trabalhista, Mariana Costa',
    value: matterValue,
  },
}

export const TabsSplitTheGroups: Story = {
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

export const MatterSummaryShowsThePartiesAndTheLawsuit: Story = {
  args: Matter.args,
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
      within(parties).getByText('TransVale Logística S.A.'),
    ).toBeVisible()
    const lawsuit = within(sheet).getByRole('region', {
      name: /^Informações do processo/,
    })
    await expect(
      within(lawsuit).getByText('Juízo da 2ª Vara do Trabalho de São Paulo'),
    ).toBeVisible()
    await expect(within(lawsuit).getByText('2ª Vara do Trabalho')).toBeVisible()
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
