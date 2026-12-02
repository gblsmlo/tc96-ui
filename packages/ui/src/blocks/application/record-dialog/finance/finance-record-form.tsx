import { RecordDialog } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog-headline'
import { useRecordDraft } from '@tc96/ui/patterns/records/dialog/hooks/use-record-draft'
import { type ComponentProps, type ReactNode, useState } from 'react'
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
  emptyCatalogs?: ComponentProps<typeof FinanceRecordSections>['emptyCatalogs']
  error?: string
  format: FinanceRecordFormat
  headlinePlaceholder?: string
  formId: FinanceRecordDialogFormId
  initial: FinanceRecordDraft
  labels: FinanceRecordDialogLabels
  leading?: Omit<
    NonNullable<ComponentProps<typeof FinanceRecordSections>['leading']>,
    'onChange'
  > & {
    onChange: (
      value: FinanceRecordDraftValue,
      draft: FinanceRecordDraft,
    ) => void
  }
  locks?: Readonly<Record<string, string>>
  mode: FinanceRecordDialogMode
  onDraftChange?: (
    draft: FinanceRecordDraft,
    field: string,
  ) => FinanceRecordDraft | undefined
  onOpenChange: (open: boolean) => void
  onSubmit: (draft: FinanceRecordDraft) => void | Promise<void>
  open: boolean
  resetKey?: string
  submitLocked?: boolean | ((draft: FinanceRecordDraft) => boolean)
  titleAncestor?: string
}

export function FinanceRecordForm({
  catalogs,
  children,
  className,
  definition,
  emptyCatalogs,
  error,
  format,
  formId,
  headlinePlaceholder,
  initial,
  labels,
  leading,
  locks,
  mode,
  onDraftChange,
  onOpenChange,
  onSubmit,
  open,
  resetKey,
  submitLocked = false,
  titleAncestor,
}: Readonly<FinanceRecordFormProps>) {
  const { draft, latest, reset, update } = useRecordDraft(initial)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [seenKey, setSeenKey] = useState(resetKey)
  if (seenKey !== resetKey) {
    setSeenKey(resetKey)
    setErrorMessage(null)
    reset(initial)
  }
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

  const change = (id: string, value: FinanceRecordDraftValue) => {
    const patch = onDraftChange?.({ ...latest.current, [id]: value }, id)
    update({ [id]: value, ...patch })
  }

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
            titlePlaceholder={headlinePlaceholder ?? headline.fallback}
          />
        )}
        <FinanceRecordSections
          catalogs={catalogs}
          definition={definition}
          emptyCatalogs={emptyCatalogs}
          format={format}
          issueOf={(row) =>
            financeRecordRowIssue(definition, row, draft, format.today)
          }
          labels={labels}
          leading={
            leading
              ? {
                  ...leading,
                  onChange: (value) => leading.onChange(value, latest.current),
                }
              : undefined
          }
          locks={locks}
          onChange={change}
          values={draft}
        />
        {typeof children === 'function' ? children(draft) : children}
      </div>
    </RecordDialog>
  )
}
