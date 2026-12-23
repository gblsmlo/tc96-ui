import { PersonProperty } from '@tc96/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogCreateMore } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-create-more'
import { RecordDialogHeadline } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-headline'
import { RecordDialogRowShell } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-shells'
import { RecordGroupRow } from '@tc96/patterns/record-group/composition/record-group-row/record-group-row'
import { useMemo, useState } from 'react'
import { resolveRecordDialogLeads1Labels } from './labels'
import {
  createRecordDialogLeads1NextActionOptions,
  createRecordDialogLeads1SourceOptions,
  createRecordDialogLeads1StageOptions,
} from './options'
import type {
  RecordDialogLeads1NextAction,
  RecordDialogLeads1Props,
  RecordDialogLeads1Source,
  RecordDialogLeads1Stage,
  RecordDialogLeads1Values,
} from './types'
import { useRecordDialogLeads1Draft } from './use-record-dialog-leads-1-draft'

/** The create dialog of a lead, built on `RecordDialog`: a title and description headline, then the stage, source, next action and owner rows, with the create-more switch in the footer. It never saves and never fetches: `onCreate` receives the values. */
export function RecordDialogLeads1({
  className,
  defaultValues,
  labels: labelsProp,
  nextActionOptions: nextActionOptionsProp,
  onCreate,
  onOpenChange,
  open,
  people,
  sourceOptions: sourceOptionsProp,
  stageOptions: stageOptionsProp,
}: Readonly<RecordDialogLeads1Props>) {
  const labels = useMemo(
    () => resolveRecordDialogLeads1Labels(labelsProp),
    [labelsProp],
  )
  const stageOptions = useMemo(
    () => stageOptionsProp ?? createRecordDialogLeads1StageOptions(labels),
    [labels, stageOptionsProp],
  )
  const sourceOptions = useMemo(
    () => sourceOptionsProp ?? createRecordDialogLeads1SourceOptions(labels),
    [labels, sourceOptionsProp],
  )
  const nextActionOptions = useMemo(
    () =>
      nextActionOptionsProp ??
      createRecordDialogLeads1NextActionOptions(labels),
    [labels, nextActionOptionsProp],
  )
  const defaultStage = (defaultValues?.stage ??
    'new') as RecordDialogLeads1Stage
  const {
    draft,
    read,
    reset: resetDraft,
    update,
  } = useRecordDialogLeads1Draft<Omit<RecordDialogLeads1Values, 'description'>>(
    {
      nextAction: defaultValues?.nextAction ?? null,
      ownerId: defaultValues?.ownerId ?? null,
      source: defaultValues?.source ?? null,
      stage: defaultStage,
      title: defaultValues?.title ?? '',
    },
  )
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [createMore, setCreateMore] = useState(false)

  const reset = () => {
    resetDraft()
    setErrorMessage(null)
  }

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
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
      onSubmit={async (event) => {
        setErrorMessage(null)
        const data = new FormData(event.currentTarget)
        const values = read()
        const parsed: RecordDialogLeads1Values = {
          description: String(data.get('description') ?? '').trim(),
          nextAction: values.nextAction,
          ownerId: values.ownerId,
          source: values.source,
          stage: values.stage,
          title: values.title.trim(),
        }
        if (parsed.title === '') return false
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
      submitDisabled={draft.title.trim() === ''}
      submitLabel={labels.submit}
      submitOnModEnter
      submittingLabel={labels.submitting}
      title={labels.titleText}
      titleAncestor={labels.titleAncestor}
    >
      <RecordDialogRowShell
        headline={
          <RecordDialogHeadline
            descriptionLabel={labels.description}
            descriptionMinHeight
            descriptionPlaceholder={labels.descriptionPlaceholder}
            onTitleChange={(title) => update({ title })}
            title={draft.title}
            titleLabel={labels.title}
            titlePlaceholder={labels.titlePlaceholder}
          />
        }
      >
        <RecordGroupRow label={labels.stage}>
          <SelectProperty
            ariaLabel={labels.stage}
            onValueChange={(value) =>
              update({
                stage:
                  (value as RecordDialogLeads1Stage | null) ?? defaultStage,
              })
            }
            options={stageOptions}
            value={draft.stage}
          />
        </RecordGroupRow>
        <RecordGroupRow label={labels.source}>
          <SelectProperty
            ariaLabel={labels.source}
            onValueChange={(value) =>
              update({ source: value as RecordDialogLeads1Source | null })
            }
            options={sourceOptions}
            placeholder={labels.addSource}
            value={draft.source}
          />
        </RecordGroupRow>
        <RecordGroupRow label={labels.owner}>
          <PersonProperty
            ariaLabel={labels.owner}
            dropdownPlacement={{ align: 'start' }}
            onValueChange={(ownerId) => update({ ownerId })}
            options={people}
            placeholder={labels.noOwner}
            value={draft.ownerId}
          />
        </RecordGroupRow>
        <RecordGroupRow label={labels.nextAction}>
          <SelectProperty
            ariaLabel={labels.nextAction}
            onValueChange={(value) =>
              update({
                nextAction: value as RecordDialogLeads1NextAction | null,
              })
            }
            options={nextActionOptions}
            placeholder={labels.addNextAction}
            value={draft.nextAction}
          />
        </RecordGroupRow>
      </RecordDialogRowShell>
    </RecordDialog>
  )
}
