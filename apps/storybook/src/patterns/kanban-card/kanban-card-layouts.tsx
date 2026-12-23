import {
  CalendarBlankIcon,
  FileTextIcon,
  ListChecksIcon,
  RadioButtonIcon,
} from '@phosphor-icons/react'
import {
  Checklist,
  type ChecklistItem,
  KanbanCard,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardSkeleton,
  KanbanCardTitle,
  PersonProperty,
  RecordDialog,
  RecordDialogHeadline,
  RecordDialogRowShell,
  RecordGroupRow,
} from '@tc96/patterns'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { useState } from 'react'
import {
  type Deal,
  type DealStage,
  initialDeals,
} from '../collection/fixtures/deals'
import {
  CardCountMenu,
  CardField,
  CardMenu,
} from '../collection/fixtures/kanban-card-parts'
import { DealCard } from '../collection/fixtures/pipeline-usage'
import { personOptions } from '../collection/fixtures/task-fields'
import {
  renderTaskKanbanCard,
  useTasks,
} from '../collection/fixtures/task-renderers'
import type { KanbanCardControls } from './kanban-card-controls.ts'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'

type CardParts = Omit<KanbanCardControls, 'loading' | 'title'>

const ignore = () => undefined

export function SampleKanbanCard({
  card,
  description,
  dimmed,
  display,
  fields,
  footer,
  menu,
  onOpen = ignore,
  openTrigger,
  selected,
}: Readonly<CardParts & { card: { title: string }; onOpen?: () => void }>) {
  const assignee = (
    <KanbanCardControl className="ml-auto">
      <PersonProperty
        placeholder="Sem responsável"
        ariaLabel="Responsável"
        avatarSize="sm"
        display="avatar"
        options={personOptions}
        readOnly
        value="ana"
        variant="plain"
      />
    </KanbanCardControl>
  )

  return (
    <KanbanCard
      dimmed={dimmed}
      display={display}
      selected={selected}
      interactive={openTrigger}
    >
      {openTrigger ? (
        <KanbanCardOpenTrigger
          aria-label={`Abrir ${card.title}`}
          onClick={onOpen}
        />
      ) : null}
      <KanbanCardHeader>
        <KanbanCardTitle>{card.title}</KanbanCardTitle>
        {description ? (
          <KanbanCardDescription>
            Descrição curta do card.
          </KanbanCardDescription>
        ) : null}
        {menu ? (
          <CardMenu
            items={[{ label: 'Editar' }, { label: 'Duplicar' }]}
            label={`Mais ações de ${card.title}`}
          />
        ) : null}
      </KanbanCardHeader>
      {fields ? (
        <KanbanCardBody>
          <CardField icon={<RadioButtonIcon aria-hidden />} label="Campo">
            Valor
          </CardField>
          <CardField icon={<CalendarBlankIcon aria-hidden />} label="Prazo">
            20 nov.
          </CardField>
        </KanbanCardBody>
      ) : null}
      {footer ? (
        <KanbanCardFooter>
          <KanbanCardControl className="min-w-0 flex-1">
            <CardCountMenu
              count={1}
              icon={<FileTextIcon aria-hidden />}
              items={[{ label: 'Criar nota' }, { label: 'Ver notas' }]}
              label={`Notas de ${card.title}: 1`}
            />
          </KanbanCardControl>
          {assignee}
        </KanbanCardFooter>
      ) : null}
    </KanbanCard>
  )
}

export function ComposedKanbanCard({
  loading,
  title,
  ...parts
}: Readonly<KanbanCardControls>) {
  if (loading)
    return (
      <KanbanCardSkeleton
        assignee={parts.footer}
        counts={parts.footer ? 1 : 0}
        descriptionLines={parts.description ? 1 : 0}
        dimmed={parts.dimmed}
        display={parts.display}
        fields={parts.fields ? 2 : 0}
        label="Carregando card"
        menu={parts.menu}
        selected={parts.selected}
      />
    )

  return <SampleKanbanCard card={{ title }} {...parts} />
}

export function DealCardExample({
  onOpen = ignore,
}: Readonly<{ onOpen?: () => void }>) {
  const [deal, setDeal] = useState<Deal>(initialDeals[0] as Deal)

  return (
    <DealCard
      deal={deal}
      onOpen={onOpen}
      onOwnerChange={(ownerId) =>
        setDeal((previous) => ({ ...previous, ownerId }))
      }
      onStageChange={(stage: DealStage) =>
        setDeal((previous) => ({ ...previous, stage }))
      }
    />
  )
}

export function TaskCardExample() {
  const { tasks, updateTask } = useTasks()
  const task = tasks[0]
  if (!task) return null

  return renderTaskKanbanCard(updateTask)(task)
}

const subTasks: readonly ChecklistItem[] = [
  { completed: true, id: 's1', title: 'Revisar textos' },
  { completed: false, id: 's2', title: 'Publicar páginas' },
  { completed: false, id: 's3', title: 'Avisar o time de vendas' },
]

const subTaskAssignees = ['Ana Lima', 'Marina Costa', 'Rui Matos']

export interface SubTaskDraft {
  readonly assignee: string
  readonly title: string
}

export function SubTasksCardExample({
  onCreateSubTask = ignore,
  onOpen = ignore,
  onSubTaskChange = ignore,
}: Readonly<{
  onCreateSubTask?: (subTask: SubTaskDraft) => void
  onOpen?: () => void
  onSubTaskChange?: (id: string, completed: boolean) => void
}>) {
  const [dialog, setDialog] = useState<'create' | 'view' | null>(null)
  const [itemDraft, setItemDraft] = useState('')
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState('Ana Lima')
  const done = subTasks.filter((subTask) => subTask.completed).length
  const close = () => {
    setDialog(null)
    setItemDraft('')
    setTitle('')
    setAssignee('Ana Lima')
  }

  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label="Abrir tarefa Lançar o site"
        onClick={onOpen}
      />
      <KanbanCardHeader>
        <KanbanCardTitle>Lançar o site</KanbanCardTitle>
        <KanbanCardDescription>
          Publicar a nova versão com as páginas revisadas.
        </KanbanCardDescription>
      </KanbanCardHeader>
      <KanbanCardFooter>
        <KanbanCardControl>
          <Menu>
            <MenuTrigger
              render={
                <KanbanCardActionButton aria-label="Subtarefas de Lançar o site" />
              }
            >
              <ListChecksIcon aria-hidden="true" className="size-3.5" />
              <span className="tabular-nums">
                {done}/{subTasks.length}
              </span>
            </MenuTrigger>
            <MenuPopup align="start">
              <MenuItem onClick={() => setDialog('create')}>
                Criar subtarefa
              </MenuItem>
              <MenuItem onClick={() => setDialog('view')}>
                Ver subtarefas
              </MenuItem>
            </MenuPopup>
          </Menu>
          <RecordDialog
            onOpenChange={(open) => {
              if (!open) close()
            }}
            onSubmit={() => true}
            open={dialog === 'view'}
            submitLabel="Fechar"
            title="Lançar o site"
          >
            <Checklist
              {...checklistPtBr}
              ariaLabel="Subtarefas de Lançar o site"
              items={subTasks}
              newItemPlaceholder="Adicionar subtarefa"
              newItemTitle={itemDraft}
              onCreate={() => setItemDraft('')}
              onItemCompletionChange={onSubTaskChange}
              onItemMove={ignore}
              onItemRename={ignore}
              onNewItemTitleChange={setItemDraft}
              variant="plain"
            />
          </RecordDialog>
          <RecordDialog
            cancelLabel="Cancelar"
            onOpenChange={(open) => {
              if (!open) close()
            }}
            onSubmit={() => {
              onCreateSubTask({ assignee, title: title.trim() })
              return true
            }}
            open={dialog === 'create'}
            stretchBody
            submitDisabled={title.trim() === ''}
            submitLabel="Criar subtarefa"
            title="Nova subtarefa"
            titleAncestor="Lançar o site"
          >
            <RecordDialogHeadline
              descriptionLabel="Descrição"
              descriptionMinHeight
              descriptionPlaceholder="Adicionar descrição…"
              onTitleChange={setTitle}
              title={title}
              titleLabel="Título da subtarefa"
              titlePlaceholder="Título da subtarefa"
            />
            <RecordDialogRowShell>
              <RecordGroupRow label="Responsável">
                <Select
                  onValueChange={(value) => {
                    if (value !== null) setAssignee(value)
                  }}
                  value={assignee}
                >
                  <SelectTrigger aria-label="Responsável" size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectPopup>
                    {subTaskAssignees.map((name) => (
                      <SelectItem key={name} value={name}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>
              </RecordGroupRow>
            </RecordDialogRowShell>
          </RecordDialog>
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}
