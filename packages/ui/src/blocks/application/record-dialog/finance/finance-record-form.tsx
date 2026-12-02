import { RecordDialog } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog-headline'
import { useRecordDraft } from '@tc96/ui/patterns/records/dialog/hooks/use-record-draft'
import { type ReactNode, useState } from 'react'
import type { FinanceRecordDialogFormDefinition } from './contexts/definition'
import { FinanceRecordSections } from './finance-record-sections'
import type {
  FinanceRecordCatalogs,
  FinanceRecordDraft,
  FinanceRecordDraftValue,
  FinanceRecordFormat,
} from './options'
import { canSubmitFinanceRecord, financeRecordRowIssue } from './rules'
import type {
  FinanceRecordDialogFormId,
  FinanceRecordDialogLabels,
  FinanceRecordDialogMode,
} from './types'
import { financeRecordDialogVariants } from './variants'

interface FinanceRecordFormProps {
  catalogs: FinanceRecordCatalogs
  children?: ReactNode | ((draft: FinanceRecordDraft) => ReactNode)
  className?: string
  definition: FinanceRecordDialogFormDefinition
  error?: string
  format: FinanceRecordFormat
  formId: FinanceRecordDialogFormId
  initial: FinanceRecordDraft
  labels: FinanceRecordDialogLabels
  locks?: Readonly<Record<string, string>>
  mode: FinanceRecordDialogMode
  onOpenChange: (open: boolean) => void
  onSubmit: (draft: FinanceRecordDraft) => void | Promise<void>
  open: boolean
  submitLocked?: boolean | ((draft: FinanceRecordDraft) => boolean)
  titleAncestor?: string
}

/** The shared form of every finance context: a `RecordDialog` with the headline, the sections and the submit that reports its draft. Internal to `FinanceRecordDialog`. */
export function FinanceRecordForm({
  catalogs,
  children,
  className,
  definition,
  error,
  format,
  formId,
  initial,
  labels,
  locks,
  mode,
  onOpenChange,
  onSubmit,
  open,
  submitLocked = false,
  titleAncestor,
}: Readonly<FinanceRecordFormProps>) {
  const { draft, latest, reset, update } = useRecordDraft(initial)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const text = labels.forms[formId]
  const headline = text.headline ?? labels.fields.title

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next)
    if (next) return
    reset(initial)
    setErrorMessage(null)
  }

  const handleSubmit = async () => {
    setErrorMessage(null)
    try {
      await onSubmit(latest.current)
    } catch (thrown) {
      setErrorMessage(thrown instanceof Error ? thrown.message : labels.failed)
      return false
    }
    return true
  }

  const change = (id: string, value: FinanceRecordDraftValue) =>
    update({ [id]: value })

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      className={className}
      errorMessage={errorMessage ?? error ?? null}
      onOpenChange={handleOpenChange}
      onSubmit={handleSubmit}
      open={open}
      submitDisabled={
        (typeof submitLocked === 'function'
          ? submitLocked(draft)
          : submitLocked) ||
        !canSubmitFinanceRecord(definition, draft, format.today)
      }
      submitLabel={mode === 'edit' ? text.submitEdit : text.submit}
      submitOnModEnter
      submittingLabel={text.saving}
      title={mode === 'edit' ? text.editTitle : text.createTitle}
      titleAncestor={titleAncestor ?? text.titleAncestor}
    >
      <div className={financeRecordDialogVariants({ part: 'stack' })}>
        {definition.headline === false ? null : (
          <RecordDialogHeadline
            onTitleChange={(title) => update({ title })}
            title={String(draft.title ?? '')}
            titleLabel={headline.label}
            titlePlaceholder={headline.fallback}
          />
        )}
        <FinanceRecordSections
          catalogs={catalogs}
          definition={definition}
          format={format}
          issueOf={(row) =>
            financeRecordRowIssue(definition, row, draft, format.today)
          }
          labels={labels}
          locks={locks}
          onChange={change}
          values={draft}
        />
        {typeof children === 'function' ? children(draft) : children}
      </div>
    </RecordDialog>
  )
}
