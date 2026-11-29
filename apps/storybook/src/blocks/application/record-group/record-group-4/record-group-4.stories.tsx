import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroup4 as RecordGroup4Block,
  type RecordGroup4Document,
} from '@tc96/ui/blocks/application/record-group/record-group-4'
import { useState } from 'react'
import { expect, fn, screen, userEvent, within } from 'storybook/test'
import {
  createdDocument,
  documentsErrorMessage,
  documentsLabels,
  documentsMembers,
  initialDocuments,
} from '../fixtures/documents.tsx'

interface DocumentsProps {
  empty: boolean
  error: boolean
  onDocumentAction: (documentId: string, actionId: string) => void
  onOpenDocument: (id: string) => void
}

function DocumentsState({
  error,
  initial,
  onDocumentAction,
  onOpenDocument,
}: Readonly<
  Omit<DocumentsProps, 'empty'> & { initial: readonly RecordGroup4Document[] }
>) {
  const [documents, setDocuments] = useState(initial)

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
    <RecordGroup4Block
      documents={documents}
      errors={error ? [documentsErrorMessage] : []}
      labels={documentsLabels}
      members={documentsMembers}
      onCreate={() => setDocuments((current) => [createdDocument, ...current])}
      onDocumentAction={onDocumentAction}
      onOpenDocument={onOpenDocument}
      onSharedWithChange={changeSharedWith}
    />
  )
}

function Documents({ empty, ...props }: Readonly<DocumentsProps>) {
  return (
    <DocumentsState
      {...props}
      initial={empty ? [] : initialDocuments}
      key={empty ? 'empty' : 'documents'}
    />
  )
}

const meta = {
  args: {
    empty: false,
    error: false,
    onDocumentAction: fn(),
    onOpenDocument: fn(),
  },
  argTypes: {
    empty: { control: 'boolean' },
    error: { control: 'boolean' },
  },
  component: Documents,
  decorators: [
    (Story) => (
      <div className="w-105 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/RecordGroup4',
} satisfies Meta<typeof Documents>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroup4: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Lists the documents of a record in a plain group: the title carries the count, and each document is a row with its icon in an `IconFrame` tinted by `color`, the name as the button that opens it, then the people in `sharedWith` as 24px avatars only (up to three, then `+N` for the rest, named by `labels.sharedWith` and shown in a tooltip), the prepared `meta` text and a "..." menu that renders only when the document has `actions` (Open first, then the actions, then, with `members` and `onSharedWithChange`, an Access submenu that lists every member as a checkbox checked when the member is in `sharedWith`, so unchecking removes the member from the file and checking adds one, then the destructive ones after a separator). New document and View all render only with `onCreate` and `onViewAll`, and they sit in the header, so they stay reachable when the group is empty or folded; the story passes no `onViewAll`. `errors` renders each message as an alert above the rows and replaces the empty message, and `loading` keeps the group open with skeleton rows while it has no documents. The block holds no state and opens no dialog: the documents come in as props, and `onOpenDocument`, `onDocumentAction`, `onCreate` and `onViewAll` leave through callbacks. The `empty` and `error` controls start the story with no documents or with a failed read; the story appends a document on create, and the open and action callbacks show in the Actions panel.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Documentos/ })

    await expect(group).toHaveAccessibleName('Documentos 3')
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
    await expect(
      canvas.getByRole('img', {
        name: 'Compartilhado com Ana Souza, Bruno Lima',
      }),
    ).toBeVisible()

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
      await screen.findByRole('menuitem', { name: 'Acesso' }),
    )
    await expect(
      await screen.findByRole('menuitemcheckbox', { name: 'Fábio Nunes' }),
    ).not.toBeChecked()
    await userEvent.click(
      screen.getByRole('menuitemcheckbox', { name: 'Ana Souza' }),
    )
    await expect(
      screen.getByRole('menuitemcheckbox', { name: 'Ana Souza' }),
    ).not.toBeChecked()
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
