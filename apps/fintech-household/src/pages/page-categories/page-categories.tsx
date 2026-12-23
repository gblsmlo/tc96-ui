import { SettingsCatalog9 } from '@tc96/blocks/application/settings/catalog/settings-catalog-9'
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
  type CategoryWithUsage,
  createCategory,
  updateCategory,
} from '../../api/settings.ts'
import { useCanWrite } from '../../shell/session.tsx'
import { catalogOf } from './records.ts'
import { categoryNameSchema, newCategorySchema } from './schemas.ts'
import { useCategories } from './use-categories.ts'
import { settingsCatalog9PtBr } from '../../texts/settings-catalog-9.ts'

type Editing =
  | { type: 'new' }
  | { category: CategoryWithUsage; type: 'edit' | 'subcategory' }

export function PageCategories() {
  const { categories, change, error, loading, retry, save, workspace } =
    useCategories()
  const canWrite = useCanWrite()
  const [editing, setEditing] = useState<Editing | null>(null)
  const [archiving, setArchiving] = useState<CategoryWithUsage | null>(null)
  const catalog = catalogOf(categories ?? [])
  const close = (open: boolean) => {
    if (!open) setEditing(null)
  }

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
          <SettingsCatalog9
            archivedCategories={catalog.archived}
            categories={catalog.active}
            error={!categories && !loading}
            labels={{
              ...settingsCatalog9PtBr.labels,
              description: `Para que serve cada receita e despesa de ${workspace.name}.`,
              emptyDescription:
                'Crie uma categoria para classificar receitas e despesas.',
              entries: (count) =>
                `${count} ${count === 1 ? 'transação' : 'transações'}`,
              title: `Categorias de ${workspace.name}`,
            }}
            onCategoryAction={
              canWrite
                ? (id, action) => {
                    const category = categories?.find(
                      (candidate) => candidate.id === id,
                    )
                    if (!category) return
                    if (action === 'edit')
                      setEditing({ category, type: 'edit' })
                    else if (action === 'add-subcategory')
                      setEditing({ category, type: 'subcategory' })
                    else if (action === 'archive') setArchiving(category)
                    else
                      change(() =>
                        updateCategory(workspace.id, id, { archived: false }),
                      )
                  }
                : undefined
            }
            onCreate={
              canWrite && categories
                ? () => setEditing({ type: 'new' })
                : undefined
            }
            onRetry={retry}
            pending={loading}
          />
        </div>
      </ScrollArea>

      {editing?.type === 'new' ? (
        <RecordDialogForm
          defaultValues={{ direction: 'expense' }}
          layout="row"
          onCreate={({ direction, title }) =>
            save(() =>
              createCategory(workspace.id, {
                direction: direction ?? 'expense',
                name: title,
                parentId: null,
              }),
            )
          }
          onOpenChange={close}
          open
          schema={newCategorySchema}
        />
      ) : null}

      {editing && editing.type !== 'new' ? (
        <RecordDialogForm
          defaultValues={{
            title: editing.type === 'edit' ? editing.category.name : '',
          }}
          onCreate={({ title }) =>
            save(() =>
              editing.type === 'edit'
                ? updateCategory(workspace.id, editing.category.id, {
                    name: title,
                  })
                : createCategory(workspace.id, {
                    direction: editing.category.direction,
                    name: title,
                    parentId: editing.category.id,
                  }),
            )
          }
          onOpenChange={close}
          open
          schema={categoryNameSchema}
          texts={
            editing.type === 'subcategory'
              ? {
                  submit: 'Criar subcategoria',
                  title: `Nova subcategoria de ${editing.category.name}`,
                }
              : undefined
          }
        />
      ) : null}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setArchiving(null)
        }}
        open={archiving !== null}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Arquivar {archiving?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Ela deixa de aparecer nos novos lançamentos, junto com as
              subcategorias. As transações continuam com ela, e você pode
              restaurar depois.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              Cancelar
            </AlertDialogClose>
            <AlertDialogClose
              onClick={() => {
                if (archiving)
                  change(() =>
                    updateCategory(workspace.id, archiving.id, {
                      archived: true,
                    }),
                  )
              }}
              render={<Button size="sm" variant="destructive" />}
            >
              Arquivar
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </PageFrame>
  )
}
