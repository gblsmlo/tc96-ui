import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  recordPreview1DetailsSchema,
  recordPreview1FinanceSchema,
  recordPreview1MatterSchema,
  RecordPreview1,
  recordPreview1TaskSchema,
} from '@tc96/blocks/application/record-preview/record-preview-1'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  detailsPreviewValue,
  financeValue,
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
    schema: recordPreview1TaskSchema,
    title: 'Protocolar recurso ordinário',
    value: taskValue,
  },
  argTypes: recordPreviewArgTypes,
  component: RecordPreview1,
  parameters: { layout: 'centered' },
  render: statefulRender(RecordPreview1),
  title: 'Blocks/Application/Record Preview/RecordPreview1',
} satisfies Meta<typeof RecordPreview1>

export default meta

type Story = StoryObj<typeof meta>

export const Task: Story = {}

export const Details: Story = {
  args: {
    description: undefined,
    schema: recordPreview1DetailsSchema,
    title: 'Mariana Costa',
    value: detailsPreviewValue,
  },
}

export const Finance: Story = {
  args: {
    description: 'Contrato de honorários, ação trabalhista',
    groups: {
      entries: { onAdd: () => {}, onItemAction: () => {} },
      info: ownerGroups.info,
    },
    schema: recordPreview1FinanceSchema,
    title: 'Contrato 2026/014',
    value: financeValue,
  },
}

export const Matter: Story = {
  args: {
    description: '0001234-56.2026.5.02.0002',
    groups: matterGroups,
    schema: recordPreview1MatterSchema,
    title: 'Reclamação trabalhista, Mariana Costa',
    value: matterValue,
  },
}

const dialog = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: 'Protocolar recurso ordinário',
  })

export const GroupsAreCardsInSchemaOrder: Story = {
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

export const EditReportsTheGroupAndField: Story = {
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

export const LoadingKeepsTheGroupLabels: Story = {
  args: { status: 'loading', title: undefined },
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

export const NullValueIsNotFound: Story = {
  args: { title: undefined, value: null },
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
