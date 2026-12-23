import { SettingsCatalog1 } from '@tc96/blocks/application/settings/catalog/settings-catalog-1'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  Button,
  PageFrame,
  RecordDialogForm,
  ScrollArea,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import {
  createTag,
  deleteTag,
  type TagWithUsage,
  updateTag,
} from '../../api/settings.ts'
import { useCanWrite } from '../../shell/session.tsx'
import { defaultTagColor, tagSchema } from './schema.ts'
import { useTags } from './use-tags.ts'
import { settingsCatalog1PtBr } from '../../texts/settings-catalog-1.ts'

type Editing = { tag: TagWithUsage | null }

const countOf = (count: number) =>
  `${count} ${count === 1 ? 'transação' : 'transações'}`

export function PageTags() {
  const { change, error, loading, retry, save, tags, workspace } = useTags()
  const canWrite = useCanWrite()
  const [editing, setEditing] = useState<Editing | null>(null)
  const [deleting, setDeleting] = useState<TagWithUsage | null>(null)

  return (
    <PageFrame
      header={
        error ? (
          <Text
            className="mx-auto w-full max-w-2xl"
            foreground="destructive"
            role="alert"
            size="sm"
          >
            {error.message}
          </Text>
        ) : null
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-1 pb-6">
          <SettingsCatalog1
            canAddSubtag={false}
            error={!tags && !loading}
            labels={{
              ...settingsCatalog1PtBr.labels,
              description: `Marcas livres que cruzam as categorias de ${workspace.name}.`,
              emptyDescription:
                'Crie uma tag, como “Viagem”, para marcar transações.',
              title: `Tags de ${workspace.name}`,
              usage: countOf,
            }}
            onCreate={
              canWrite && tags ? () => setEditing({ tag: null }) : undefined
            }
            onRetry={retry}
            onTagAction={
              canWrite
                ? (id, action) => {
                    const tag = tags?.find((candidate) => candidate.id === id)
                    if (!tag) return
                    if (action === 'edit') setEditing({ tag })
                    else setDeleting(tag)
                  }
                : undefined
            }
            pending={loading}
            tags={(tags ?? []).map(
              ({ colorClassName, id, name, transactionCount }) => ({
                colorClassName,
                id,
                leads: transactionCount,
                name,
                tasks: 0,
              }),
            )}
          />
        </div>
      </ScrollArea>

      {editing ? (
        <RecordDialogForm
          defaultValues={{
            colorClassName: editing.tag?.colorClassName ?? defaultTagColor,
            title: editing.tag?.name ?? '',
          }}
          layout="row"
          onCreate={({ colorClassName, title }) =>
            save(() => {
              const input = {
                colorClassName: colorClassName ?? defaultTagColor,
                name: title,
              }
              return editing.tag
                ? updateTag(workspace.id, editing.tag.id, input)
                : createTag(workspace.id, input)
            })
          }
          onOpenChange={(open) => {
            if (!open) setEditing(null)
          }}
          open
          schema={tagSchema}
          texts={
            editing.tag ? undefined : { submit: 'Criar tag', title: 'Nova tag' }
          }
        />
      ) : null}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        open={deleting !== null}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir {deleting?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              A tag sai de {countOf(deleting?.transactionCount ?? 0)}. As
              transações continuam.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              Cancelar
            </AlertDialogClose>
            <AlertDialogClose
              onClick={() => {
                if (deleting) change(() => deleteTag(workspace.id, deleting.id))
              }}
              render={<Button size="sm" variant="destructive" />}
            >
              Excluir
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </PageFrame>
  )
}
