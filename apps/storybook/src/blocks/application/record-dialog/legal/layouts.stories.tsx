import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  legalRecordDialogLookup,
  legalRecordDialogOabEmpty,
  legalRecordDialogOabError,
  legalRecordDialogOabLoading,
  legalRecordDialogOabReady,
} from '../fixtures/legal-record-dialog.ts'
import { ComposedLegalRecordDialog } from './legal-record-dialog-layouts.tsx'

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Legal/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Origin: Story = {
  name: 'Origem',
  render: () => <ComposedLegalRecordDialog kind="lawsuit" source="origin" />,
}

export const ManualLawsuit: Story = {
  name: 'Processo manual',
  render: () => <ComposedLegalRecordDialog kind="lawsuit" source="manual" />,
}

export const LawsuitByNumber: Story = {
  name: 'Processo por número',
  render: () => (
    <ComposedLegalRecordDialog
      kind="lawsuit"
      lookup={legalRecordDialogLookup}
      source="number"
    />
  ),
}

export const LawsuitByOabLawyers: Story = {
  name: 'Processo por OAB — advogados',
  render: () => <ComposedLegalRecordDialog kind="lawsuit" source="oab" />,
}

export const LawsuitByOabSearching: Story = {
  name: 'Processo por OAB — carregando',
  render: () => (
    <ComposedLegalRecordDialog
      kind="lawsuit"
      oab={legalRecordDialogOabLoading}
      source="oab"
    />
  ),
}

export const LawsuitByOabSearchFailed: Story = {
  name: 'Processo por OAB — erro na busca',
  render: () => (
    <ComposedLegalRecordDialog
      kind="lawsuit"
      oab={legalRecordDialogOabError}
      source="oab"
    />
  ),
}

export const LawsuitByOabResults: Story = {
  name: 'Processo por OAB — resultados',
  render: () => (
    <ComposedLegalRecordDialog
      kind="lawsuit"
      oab={legalRecordDialogOabReady}
      source="oab"
    />
  ),
}

export const LawsuitByOabEmpty: Story = {
  name: 'Processo por OAB — vazio',
  render: () => (
    <ComposedLegalRecordDialog
      kind="lawsuit"
      oab={legalRecordDialogOabEmpty}
      source="oab"
    />
  ),
}

export const LawsuitByOabNoLawyers: Story = {
  name: 'Processo por OAB — sem advogados',
  render: () => (
    <ComposedLegalRecordDialog kind="lawsuit" lawyers={[]} source="oab" />
  ),
}

export const Matter: Story = {
  name: 'Caso',
  render: () => <ComposedLegalRecordDialog kind="matter" />,
}

export const EditManualLawsuit: Story = {
  name: 'Editar processo manual',
  render: () => (
    <ComposedLegalRecordDialog editing kind="lawsuit" source="manual" />
  ),
}
