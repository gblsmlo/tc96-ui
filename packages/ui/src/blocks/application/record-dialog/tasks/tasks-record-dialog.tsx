import { ArrowsOutSimpleIcon, DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { Menu, MenuCheckboxItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import { emptyScheduleValue } from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { PersonProperty } from '@tc96/ui/patterns/properties/display/person/person-property'
import { ScheduleProperty } from '@tc96/ui/patterns/properties/display/schedule/schedule-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { PropertySurface } from '@tc96/ui/patterns/properties/shared/property-surface'
import { RecordDialog } from '@tc96/ui/patterns/record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogCreateMore } from '@tc96/ui/patterns/record-dialog/composition/record-dialog/record-dialog-create-more'
import { RecordDialogHeadline } from '@tc96/ui/patterns/record-dialog/composition/record-dialog/record-dialog-headline'
import { RecordDialogInlineShell } from '@tc96/ui/patterns/record-dialog/composition/record-dialog/record-dialog-shells'
import { useRecordDraft } from '@tc96/ui/patterns/record-dialog/hooks/use-record-draft'
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { resolveTasksRecordDialogLabels } from './labels'
import {
  createTasksRecordDialogPriorityOptions,
  createTasksRecordDialogStatusOptions,
  createTasksRecordDialogVisibilityOptions,
  defaultTasksRecordDialogProperties,
  tasksRecordDialogProperties,
} from './options'
import type {
  TasksRecordDialogPropertyId,
  TasksRecordDialogProps,
  TasksRecordDialogValues,
} from './types'

type Draft = Omit<TasksRecordDialogValues, 'tags'> & { tags: readonly string[] }

function createDraft(
  defaultValues: TasksRecordDialogProps['defaultValues'],
): Draft {
  return {
    assignee: defaultValues?.assignee ?? null,
    description: defaultValues?.description ?? '',
    due: defaultValues?.due ?? null,
    priority: defaultValues?.priority ?? 'none',
    schedule: defaultValues?.schedule ?? emptyScheduleValue,
    status: defaultValues?.status ?? 'todo',
    tags: defaultValues?.tags ?? [],
    title: defaultValues?.title ?? '',
    type: defaultValues?.type ?? null,
    visibility: defaultValues?.visibility ?? 'workspace',
  }
}

/** The create dialog of a task, built on `RecordDialog` and its inline shell: title and description, then status, priority, type, assignee, schedule, due date, visibility and tags as pickers. `defaultProperties` picks which ones show first and a menu adds or removes the rest. An empty title shows an error on submit. It never saves and never fetches: `onCreate` receives the values. */
export function TasksRecordDialog({
  className,
  defaultProperties = defaultTasksRecordDialogProperties,
  defaultValues,
  labels: labelsProp,
  locale = 'pt-BR',
  onCreate,
  onOpenAsPage,
  onOpenChange,
  onPropertiesChange,
  open,
  people,
  priorityOptions: priorityOptionsProp,
  statusOptions: statusOptionsProp,
  tags,
  typeOptions,
  visibilityOptions: visibilityOptionsProp,
}: Readonly<TasksRecordDialogProps>) {
  const labels = useMemo(
    () => resolveTasksRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const statusOptions = useMemo(
    () => statusOptionsProp ?? createTasksRecordDialogStatusOptions(labels),
    [labels, statusOptionsProp],
  )
  const priorityOptions = useMemo(
    () => priorityOptionsProp ?? createTasksRecordDialogPriorityOptions(labels),
    [labels, priorityOptionsProp],
  )
  const visibilityOptions = useMemo(
    () =>
      visibilityOptionsProp ?? createTasksRecordDialogVisibilityOptions(labels),
    [labels, visibilityOptionsProp],
  )
  const available = useMemo(
    () =>
      tasksRecordDialogProperties.filter(
        (id) =>
          (id !== 'tags' || tags !== undefined) &&
          (id !== 'type' || typeOptions !== undefined),
      ),
    [tags, typeOptions],
  )
  const {
    draft,
    latest,
    reset: resetDraft,
    update,
  } = useRecordDraft<Draft>(() => createDraft(defaultValues))
  const defaultValuesRef = useRef(defaultValues)
  defaultValuesRef.current = defaultValues
  const seedKey = JSON.stringify(defaultValues ?? null)
  const seededKey = useRef(seedKey)
  const [shown, setShown] = useState<readonly TasksRecordDialogPropertyId[]>(
    () => [...new Set(defaultProperties)],
  )
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [titleError, setTitleError] = useState(false)
  const [createMore, setCreateMore] = useState(false)

  useEffect(() => {
    seededKey.current = seedKey
    if (open) resetDraft(createDraft(defaultValuesRef.current))
  }, [open, seedKey, resetDraft])

  const reset = () => {
    resetDraft(createDraft(defaultValuesRef.current))
    setErrorMessage(null)
    setTitleError(false)
  }

  const toggleProperty = (
    id: TasksRecordDialogPropertyId,
    checked: boolean,
  ) => {
    const next = checked ? [...shown, id] : shown.filter((item) => item !== id)
    setShown(next)
    onPropertiesChange?.(next)
  }

  const visibleProperties = shown.filter((id) => available.includes(id))
  const menuProperties = [
    ...visibleProperties,
    ...available.filter((id) => !visibleProperties.includes(id)),
  ]

  const renderers: Record<TasksRecordDialogPropertyId, () => ReactNode> = {
    assignee: () => (
      <PersonProperty
        ariaLabel={labels.properties.assignee}
        onValueChange={(assignee) => update({ assignee })}
        options={people}
        placeholder={labels.properties.assignee}
        value={draft.assignee}
      />
    ),
    due: () => (
      <DateProperty
        ariaLabel={labels.properties.due}
        labels={{ ...labels.date, fallback: labels.properties.due }}
        locale={locale}
        onValueChange={(due) => update({ due })}
        value={draft.due}
      />
    ),
    priority: () => (
      <SelectProperty
        ariaLabel={labels.properties.priority}
        onValueChange={(value) => update({ priority: value ?? 'none' })}
        options={priorityOptions}
        value={draft.priority}
      />
    ),
    schedule: () => (
      <ScheduleProperty
        ariaLabel={labels.properties.schedule}
        labels={labels.schedule}
        locale={locale}
        onValueChange={(schedule) => update({ schedule })}
        value={draft.schedule}
      />
    ),
    status: () => (
      <SelectProperty
        ariaLabel={labels.properties.status}
        onValueChange={(value) => update({ status: value ?? 'todo' })}
        options={statusOptions}
        value={draft.status}
      />
    ),
    tags: () => (
      <TagsProperty
        ariaLabel={labels.properties.tags}
        labels={labels.tagsPicker}
        onValueChange={(value) => update({ tags: [...value] })}
        options={tags ?? []}
        placeholder={labels.properties.tags}
        value={draft.tags}
        variant="badge"
      />
    ),
    type: () => (
      <SelectProperty
        allowEmpty
        ariaLabel={labels.properties.type}
        labels={{ emptyOption: labels.typeNone }}
        onValueChange={(type) => update({ type })}
        options={typeOptions ?? []}
        placeholder={labels.properties.type}
        value={draft.type}
      />
    ),
    visibility: () => (
      <SelectProperty
        ariaLabel={labels.properties.visibility}
        onValueChange={(value) => update({ visibility: value ?? 'workspace' })}
        options={visibilityOptions}
        value={draft.visibility}
      />
    ),
  }

  return (
    <RecordDialog
      actions={
        onOpenAsPage ? (
          <Button
            aria-label={labels.openAsPage}
            onClick={onOpenAsPage}
            size="icon"
            variant="ghost"
          >
            <ArrowsOutSimpleIcon aria-hidden />
          </Button>
        ) : undefined
      }
      cancelLabel={labels.cancel}
      className={className}
      errorMessage={errorMessage}
      footerStart={
        <RecordDialogCreateMore
          checked={createMore}
          label={labels.createMore}
          onCheckedChange={setCreateMore}
        />
      }
      keepOpenOnSuccess={createMore}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) reset()
      }}
      onSubmit={async () => {
        setErrorMessage(null)
        const { tags: chosenTags, ...values } = latest.current
        const parsed: TasksRecordDialogValues = {
          ...values,
          description: values.description.trim(),
          tags: [...chosenTags],
          title: values.title.trim(),
        }
        if (parsed.title === '') {
          setTitleError(true)
          return false
        }
        try {
          await onCreate(parsed)
        } catch (error) {
          setErrorMessage(
            error instanceof Error ? error.message : labels.saveFailed,
          )
          return false
        }
        if (createMore) reset()
        return true
      }}
      open={open}
      stretchBody
      submitLabel={labels.submit}
      submitOnModEnter
      submittingLabel={labels.submitting}
      title={labels.titleText}
      titleAncestor={labels.titleAncestor}
    >
      <RecordDialogInlineShell
        headline={
          <div className="grid gap-1">
            <RecordDialogHeadline
              descriptionLabel={labels.description}
              descriptionMinHeight
              onDescriptionChange={(description) => update({ description })}
              description={draft.description}
              descriptionPlaceholder={labels.descriptionPlaceholder}
              onTitleChange={(title) => {
                setTitleError(false)
                update({ title })
              }}
              title={draft.title}
              titleLabel={labels.titleLabel}
              titlePlaceholder={labels.titlePlaceholder}
            />
            {titleError ? (
              <p className="text-destructive-foreground text-sm" role="alert">
                {labels.titleRequired}
              </p>
            ) : null}
          </div>
        }
      >
        {visibleProperties.map((id) => (
          <div className="contents" key={id}>
            {renderers[id]()}
          </div>
        ))}
        <Menu>
          <MenuTrigger
            render={
              <PropertySurface
                aria-label={labels.moreProperties}
                muted
                render={<button type="button" />}
              />
            }
          >
            <DotsThreeIcon aria-hidden />
          </MenuTrigger>
          <MenuPopup align="start">
            {menuProperties.map((id) => (
              <MenuCheckboxItem
                checked={visibleProperties.includes(id)}
                closeOnClick={false}
                key={id}
                onCheckedChange={(checked) => toggleProperty(id, checked)}
              >
                {labels.properties[id]}
              </MenuCheckboxItem>
            ))}
          </MenuPopup>
        </Menu>
      </RecordDialogInlineShell>
    </RecordDialog>
  )
}
