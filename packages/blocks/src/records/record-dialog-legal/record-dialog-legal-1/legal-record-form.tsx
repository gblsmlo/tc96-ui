import { Button } from '@tc96/primitives/button'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-headline'
import { useRecordDraft } from '@tc96/patterns/record-dialog/hooks/use-record-draft'
import { cn } from '@tc96/utils'
import { useEffect, useMemo, useState } from 'react'
import type { RecordDialogLegal1FormDefinition } from './legal-record-definition'
import { LegalRecordSources } from './legal-record-lookup'
import { LegalRecordSections } from './legal-record-sections'
import {
  emptyRecordDialogLegal1Values,
  isFilled,
  type RecordDialogLegal1Catalogs,
} from './options'
import type {
  RecordDialogLegal1DataFormId,
  RecordDialogLegal1FieldId,
  RecordDialogLegal1Labels,
  RecordDialogLegal1Props,
  RecordDialogLegal1Value,
  RecordDialogLegal1Values,
} from './types'
import { recordDialogLegal1Variants } from './variants'

interface LegalRecordFormProps extends Pick<
  RecordDialogLegal1Props,
  'className' | 'lookup' | 'onOpenChange' | 'onSave' | 'open' | 'values'
> {
  catalogs: RecordDialogLegal1Catalogs
  currentUserId?: string
  definition: RecordDialogLegal1FormDefinition
  formId: RecordDialogLegal1DataFormId
  labels: RecordDialogLegal1Labels
  onBack?: () => void
  seed?: Partial<RecordDialogLegal1Values>
  validateNumber: (number: string) => boolean
}

/** The form step of `RecordDialogLegal1`: a `RecordDialog` with the headline, the sections and the submit that reports its values. Internal to `RecordDialogLegal1`. */
export function LegalRecordForm({
  catalogs,
  className,
  currentUserId,
  definition,
  formId,
  labels,
  lookup,
  onBack,
  onOpenChange,
  onSave,
  open,
  seed,
  validateNumber,
  values: valuesProp,
}: Readonly<LegalRecordFormProps>) {
  const mode = valuesProp ? 'edit' : 'create'
  const initial = useMemo<RecordDialogLegal1Values>(
    () => ({
      ...emptyRecordDialogLegal1Values,
      owner: currentUserId ?? catalogs.owners[0]?.value ?? null,
      phase:
        (formId === 'matter' ? catalogs.matterPhases : catalogs.phases)[0]
          ?.value ?? null,
      ...seed,
      ...valuesProp,
    }),
    [catalogs, currentUserId, formId, seed, valuesProp],
  )
  const { draft, latest, reset, update } = useRecordDraft(initial)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const text = labels.forms[formId]
  const numberValid = validateNumber(String(draft.number ?? ''))
  const missingTitle = !isFilled(draft, 'title')
  const missingRequired = definition.sections.some((section) =>
    section.rows.some((row) => row.required && !isFilled(draft, row.id)),
  )

  useEffect(() => {
    if (lookup?.values) update(lookup.values)
  }, [lookup?.values, update])

  useEffect(() => {
    if (lookup?.parties) update({ parties: lookup.parties })
  }, [lookup?.parties, update])

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next)
    if (next) return
    reset(initial)
    setErrorMessage(null)
  }

  const handleSubmit = async () => {
    setErrorMessage(null)
    const values = latest.current
    try {
      await onSave(
        { ...values, monitor: values.monitor === true && numberValid },
        { mode, source: formId === 'number' ? 'number' : 'manual' },
      )
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : labels.failed)
      return false
    }
    return true
  }

  const change = (
    id: RecordDialogLegal1FieldId,
    value: RecordDialogLegal1Value,
  ) => update({ [id]: value })

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
      className={cn(
        className,
        recordDialogLegal1Variants({ part: 'backAtStart' }),
      )}
      errorMessage={errorMessage}
      footerStart={
        onBack ? (
          <Button onClick={onBack} type="button" variant="ghost">
            {labels.back}
          </Button>
        ) : undefined
      }
      onOpenChange={handleOpenChange}
      onSubmit={handleSubmit}
      open={open}
      submitDisabled={missingTitle || missingRequired}
      submitLabel={mode === 'edit' ? text.submitEdit : text.submit}
      submitOnModEnter
      submittingLabel={text.saving}
      title={mode === 'edit' ? text.editTitle : text.createTitle}
      titleAncestor={text.titleAncestor}
    >
      <div className={recordDialogLegal1Variants({ part: 'stack' })}>
        <RecordDialogHeadline
          description={String(draft.description ?? '')}
          descriptionLabel={labels.fields.description.label}
          descriptionPlaceholder={labels.fields.description.fallback}
          onDescriptionChange={(description) => update({ description })}
          onTitleChange={(title) => update({ title })}
          title={String(draft.title ?? '')}
          titleLabel={labels.fields.title.label}
          titlePlaceholder={
            text.titlePlaceholder ?? labels.fields.title.fallback
          }
        />
        {definition.sources && lookup ? (
          <LegalRecordSources labels={labels} sources={lookup.sources} />
        ) : null}
        <LegalRecordSections
          catalogs={catalogs}
          labels={labels}
          numberValid={numberValid}
          onChange={change}
          onPartiesChange={(parties) => update({ parties })}
          sections={definition.sections}
          values={draft}
        />
      </div>
    </RecordDialog>
  )
}
