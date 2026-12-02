import { Button } from '@tc96/ui/button'
import { RecordDialog } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog-headline'
import { useRecordDraft } from '@tc96/ui/patterns/records/dialog/hooks/use-record-draft'
import { cn } from '@tc96/utils'
import { useEffect, useMemo, useState } from 'react'
import type { LegalRecordDialogFormDefinition } from './contexts/definition'
import { LegalRecordSources } from './legal-record-lookup'
import { LegalRecordSections } from './legal-record-sections'
import {
  emptyLegalRecordDialogValues,
  isFilled,
  type LegalRecordDialogCatalogs,
} from './options'
import type {
  LegalRecordDialogDataFormId,
  LegalRecordDialogFieldId,
  LegalRecordDialogLabels,
  LegalRecordDialogProps,
  LegalRecordDialogValue,
  LegalRecordDialogValues,
} from './types'
import { legalRecordDialogVariants } from './variants'

interface LegalRecordFormProps
  extends Pick<
    LegalRecordDialogProps,
    'className' | 'lookup' | 'onOpenChange' | 'onSave' | 'open' | 'values'
  > {
  catalogs: LegalRecordDialogCatalogs
  currentUserId?: string
  definition: LegalRecordDialogFormDefinition
  formId: LegalRecordDialogDataFormId
  labels: LegalRecordDialogLabels
  onBack?: (values: LegalRecordDialogValues) => void
  seed?: Partial<LegalRecordDialogValues>
  validateNumber: (number: string) => boolean
}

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
  const initial = useMemo<LegalRecordDialogValues>(
    () => ({
      ...emptyLegalRecordDialogValues,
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
  const [saving, setSaving] = useState(false)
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
    setSaving(true)
    try {
      await onSave(
        { ...values, monitor: values.monitor === true && numberValid },
        { mode, source: formId === 'number' ? 'number' : 'manual' },
      )
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : labels.failed)
      return false
    } finally {
      setSaving(false)
    }
    return true
  }

  const change = (
    id: LegalRecordDialogFieldId,
    value: LegalRecordDialogValue,
  ) => update({ [id]: value })

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      className={cn(
        className,
        legalRecordDialogVariants({ part: 'backAtStart' }),
      )}
      errorMessage={errorMessage}
      footerStart={
        onBack ? (
          <Button
            disabled={saving}
            onClick={() => onBack(latest.current)}
            type="button"
            variant="ghost"
          >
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
      <fieldset
        className={cn(
          legalRecordDialogVariants({ part: 'stack' }),
          'm-0 min-w-0 border-0 p-0',
        )}
        disabled={saving}
      >
        <RecordDialogHeadline
          description={String(draft.description ?? '')}
          descriptionLabel={labels.fields.description.label}
          descriptionPlaceholder={labels.fields.description.fallback}
          onDescriptionChange={(description) => update({ description })}
          onTitleChange={(title) => update({ title })}
          title={String(draft.title ?? '')}
          titleLabel={labels.fields.title.label}
          titlePlaceholder={labels.fields.title.fallback}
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
      </fieldset>
    </RecordDialog>
  )
}
