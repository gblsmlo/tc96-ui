import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDocuments1 as RecordGroupDocuments1Block } from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-1'
import { useState } from 'react'
import { expect, fn, screen, userEvent, within } from 'storybook/test'
import {
  compareDocuments,
  createdDocument,
  documentFilters,
  documentSharingOf,
  documentSortOptions,
  documentsLabels,
  documentsMembers,
  initialDocuments,
} from '../../fixtures/documents.tsx'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

interface DocumentsControls extends ShellControls {
  onDocumentAction: (documentId: string, actionId: string) => void
  onOpenDocument: (id: string) => void
}

function Documents({
  onDocumentAction,
  onOpenDocument,
  ...controls
}: Readonly<DocumentsControls>) {
  const [documents, setDocuments] = useState(initialDocuments)
  const { filter, rows } = useStoryFilter({
    compare: compareDocuments,
    fieldOf: documentSharingOf,
    filters: documentFilters,
    rows: controls.empty || controls.loading ? [] : documents,
    sortOptions: documentSortOptions,
  })

  const changeSharedWith = (documentId: string, memberIds: string[]) =>
    setDocuments((current) =>
      current.map((document) =>
        document.id === documentId
          ? {
              ...document,
              sharedWith: documentsMembers.filter((member) =>
                memberIds.includes(member.value),
              ),
            }
          : document,
      ),
    )

  return (
    <RecordGroupDocuments1Block
      documents={rows}
      labels={documentsLabels}
      members={documentsMembers}
      onDocumentAction={onDocumentAction}
      onOpenDocument={onOpenDocument}
      onSharedWithChange={changeSharedWith}
      {...shellProps(controls, filter)}
      onAdd={
        controls.add
          ? () => {
              controls.onAdd()
              setDocuments((current) => [createdDocument, ...current])
            }
          : undefined
      }
    />
  )
}

const meta = {
  args: {
    ...shellArgs,
    onDocumentAction: fn(),
    onOpenDocument: fn(),
  },
  argTypes: {
    ...shellArgTypes,
    onDocumentAction: { table: { disable: true } },
    onOpenDocument: { table: { disable: true } },
  },
  component: Documents,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Documents/RecordGroupDocuments1',
} satisfies Meta<typeof Documents>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupDocuments1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Lists the documents of a record: each row has its icon in an `IconFrame` tinted by `color`, the name as the button that opens it, the people in `sharedWith` as 24px avatars only (up to three, then `+N` for the rest, named by `labels.sharedWith` and shown in a tooltip), the prepared `meta` text and the shared row menu: Open first, then the `actions`, then, with `members` and `onSharedWithChange`, an Access submenu that lists every member as a checkbox, and the destructive actions after a separator. The header carries the count and the three standard actions, each only with its prop: View all (`onViewAll`), the filter (`filter`) and add (`onAdd`). The block holds no state and opens no dialog: the documents come in as props, and `onOpenDocument`, `onDocumentAction`, `onSharedWithChange` and `onAdd` leave through callbacks. The story keeps the filter state, appends a document on add and updates the sharing; the open and action callbacks show in the Actions panel.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Documentos/ })

    await expect(group).toHaveAccessibleName('Documentos 3')
    await expect(
      Array.from(
        group.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual([
      'record-group-view-all',
      'record-group-filter-trigger',
      'button',
    ])
    await expect(canvas.queryByRole('alert')).toBeNull()

    const sharedWithMany = canvas.getByRole('img', {
      name: 'Compartilhado com Ana Souza, Bruno Lima, Carla Dias, Diego Rocha, Elisa Prado',
    })
    await expect(
      sharedWithMany.querySelectorAll('[data-slot="avatar"]'),
    ).toHaveLength(3)
    await expect(
      sharedWithMany.querySelector('[data-slot="avatar-group-count"]'),
    ).toHaveTextContent('+2')

    await userEvent.click(canvas.getByRole('button', { name: 'Procuração' }))
    await expect(args.onOpenDocument).toHaveBeenCalledWith('procuracao')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Ações de Contrato assinado' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Excluir' }),
    )
    await expect(args.onDocumentAction).toHaveBeenCalledWith(
      'contrato',
      'delete',
    )

    await userEvent.click(
      canvas.getByRole('button', { name: 'Ações de Contrato assinado' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Abrir' }),
    )
    await expect(args.onOpenDocument).toHaveBeenCalledWith('contrato')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Ações de Contrato assinado' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Acesso' }),
    )
    await expect(
      await screen.findByRole('menuitemcheckbox', { name: 'Fábio Nunes' }),
    ).not.toBeChecked()
    await userEvent.click(
      screen.getByRole('menuitemcheckbox', { name: 'Ana Souza' }),
    )
    await expect(
      canvas.getByRole('img', {
        name: 'Compartilhado com Bruno Lima, Carla Dias, Diego Rocha, Elisa Prado',
      }),
    ).toHaveTextContent(/\+1$/)
    await userEvent.keyboard('{Escape}{Escape}')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Novo documento' }),
    )
    await expect(group).toHaveAccessibleName('Documentos 4')
    await expect(
      canvas.getByRole('button', { name: 'Planilha de honorários' }),
    ).toBeVisible()
  },
}
