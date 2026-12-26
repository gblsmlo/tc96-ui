import { DownloadSimpleIcon, InfoIcon } from '@phosphor-icons/react'
import { Alert, AlertAction, AlertTitle } from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'
import { DataCollectionToolbarButton } from '../../shared/collection/data-collection-toolbar-button'
import type { FinancePartsOptions } from './types'

interface FinanceExportSlotProps {
  options: Pick<FinancePartsOptions, 'exportError' | 'exporting' | 'truncated'>
  report: (action: { type: 'event'; event: 'export'; payload: null }) => void
}

/** Export at the end of the toolbar (`slots.toolbarEnd`): reports the `export` event and is disabled while `exporting`. */
export function FinanceExportButton({
  options,
  report,
  texts,
}: Readonly<
  FinanceExportSlotProps & {
    /** The definition texts: the button label is `export`. */
    texts: { export: string }
  }
>) {
  return (
    <DataCollectionToolbarButton
      disabled={options.exporting}
      onClick={() => report({ event: 'export', payload: null, type: 'event' })}
    >
      <DownloadSimpleIcon aria-hidden="true" />
      <span className="max-sm:sr-only">{texts.export}</span>
    </DataCollectionToolbarButton>
  )
}

/** The notice of a receivables list cut at the server limit (`slots.beforeRecords`), shown while `truncated`. */
export function FinanceTruncatedNotice({
  options,
  texts,
}: Readonly<
  Pick<FinanceExportSlotProps, 'options'> & {
    /** The definition texts: the notice is `truncated`. */
    texts: { truncated: string }
  }
>) {
  if (!options.truncated) return null
  return (
    <Alert variant="info">
      <InfoIcon aria-hidden="true" />
      <AlertTitle>{texts.truncated}</AlertTitle>
    </Alert>
  )
}

/** The notice of a failed statement export (`slots.beforeRecords`), shown while `exportError`; its retry reports the `export` event again. */
export function FinanceExportErrorNotice({
  options,
  report,
  texts,
}: Readonly<
  FinanceExportSlotProps & {
    /** The definition texts: the notice is `exportError`, its retry `exportRetry`. */
    texts: { exportError: string; exportRetry: string }
  }
>) {
  if (!options.exportError) return null
  return (
    <Alert variant="error">
      <AlertTitle>{texts.exportError}</AlertTitle>
      <AlertAction>
        <Button
          disabled={options.exporting}
          onClick={() =>
            report({ event: 'export', payload: null, type: 'event' })
          }
          size="sm"
          type="button"
          variant="outline"
        >
          {texts.exportRetry}
        </Button>
      </AlertAction>
    </Alert>
  )
}
