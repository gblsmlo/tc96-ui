import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  recordPreview3DocumentDetailsSchema,
  recordPreview3DocumentSchema,
  RecordPreview3,
} from '@tc96/blocks/application/record-preview/record-preview-3'
import { expect, within } from 'storybook/test'
import {
  documentDetailsValue,
  documentThumbnail,
  documentValue,
  ownerGroups,
  recordPreviewArgs,
  recordPreviewArgTypes,
  statefulRender,
} from '../record-preview-story.tsx'

const meta = {
  args: {
    ...recordPreviewArgs,
    cover: {
      alt: 'Primeira página do contrato de honorários',
      src: documentThumbnail,
    },
    description: 'PDF, 12 páginas',
    groups: ownerGroups,
    schema: recordPreview3DocumentSchema,
    title: 'Contrato de honorários.pdf',
    value: documentValue,
  },
  argTypes: { ...recordPreviewArgTypes, cover: { control: false } },
  component: RecordPreview3,
  parameters: { layout: 'centered' },
  render: statefulRender(RecordPreview3),
  title: 'Blocks/Application/Record Preview/RecordPreview3',
} satisfies Meta<typeof RecordPreview3>

export default meta

type Story = StoryObj<typeof meta>

export const Document: Story = {}

export const Details: Story = {
  args: {
    schema: recordPreview3DocumentDetailsSchema,
    value: documentDetailsValue,
  },
}

export const WithoutThumbnail: Story = {
  args: { cover: { alt: 'Contrato de honorários', src: null } },
}

const dialog = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', { name })

export const CoverComesBeforeTheGroups: Story = {
  play: async ({ canvasElement }) => {
    const sheet = await dialog(canvasElement, 'Contrato de honorários.pdf')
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

export const DetailsSwapsThePropertiesGroup: Story = {
  args: Details.args,
  play: async ({ canvasElement }) => {
    const sheet = await dialog(canvasElement, 'Contrato de honorários.pdf')
    await expect(
      within(sheet)
        .getAllByRole('region')
        .map((region) => region.querySelector('h2')?.textContent),
    ).toEqual(['Mais informações', 'Agenda', 'Registro'])
  },
  tags: ['!dev', '!autodocs'],
}

export const NoThumbnailShowsTheIcon: Story = {
  args: WithoutThumbnail.args,
  play: async ({ canvasElement }) => {
    const sheet = await dialog(canvasElement, 'Contrato de honorários.pdf')
    const cover = sheet.querySelector('[data-slot="record-preview-cover"]')
    await expect(cover?.querySelector('img')).toBeNull()
    await expect(cover?.querySelector('svg')).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingHidesTheCover: Story = {
  args: { status: 'loading', title: undefined },
  play: async ({ canvasElement }) => {
    const sheet = await dialog(canvasElement, 'Documento')
    await expect(
      sheet.querySelector('[data-slot="record-preview-cover"]'),
    ).toBeNull()
    await expect(
      sheet.querySelectorAll('[data-slot="record-group"][aria-busy="true"]'),
    ).toHaveLength(3)
  },
  tags: ['!dev', '!autodocs'],
}
