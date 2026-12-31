import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { MagnifyingGlassIcon, UsersIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@tc96/primitives/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from '@tc96/primitives/empty'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { List } from '@tc96/patterns/list/composition/list/list'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Spinner } from '@tc96/primitives/spinner'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { useId, useState } from 'react'
import { LegalRecordOabTable } from './legal-record-oab-table'
import type { RecordDialogLegal1Labels, RecordDialogLegal1Props } from './types'
import { recordDialogLegal1Variants } from './variants'

interface LegalRecordOabProps extends Pick<
  RecordDialogLegal1Props,
  | 'className'
  | 'lawyers'
  | 'locale'
  | 'oab'
  | 'oabLimit'
  | 'onImport'
  | 'onOpenChange'
  | 'onSearch'
  | 'open'
  | 'timeZone'
> {
  labels: RecordDialogLegal1Labels
  onBack?: () => void
}

const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? (words.at(-1)?.[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
}

/** The import by OAB step: a single choice of lawyer, then a table of the lawsuits found to select and import. Internal to `RecordDialogLegal1`. */
export function LegalRecordOab({
  className,
  labels,
  lawyers,
  locale: localeProp,
  oab,
  oabLimit = 50,
  onBack,
  onImport,
  onOpenChange,
  onSearch,
  open,
  timeZone,
}: Readonly<LegalRecordOabProps>) {
  const locale = useLocaleTag(localeProp)
  const titleId = useId()
  const [lawyerId, setLawyerId] = useState<string | null>(null)
  const [selected, setSelected] = useState<readonly string[]>([])
  const [changing, setChanging] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const text = labels.oab
  const dateOptions = { locale, timeZone }
  const when = (value: string, format: 'dateLong' | 'dateNumeric') => {
    const parsed = parseDayOrInstant(value)
    return parsed ? formatDate(parsed, format, dateOptions) : value
  }

  const loading = oab?.status === 'loading'
  const searched = lawyers.find(
    (item) => `${item.oabNumber}/${item.uf}` === oab?.oab,
  )
  const showResults = oab?.status === 'ready' && !changing
  const lawyer = lawyers.find(({ id }) => id === lawyerId)
  const canSearch = Boolean(lawyer) && !loading

  const reset = () => {
    setLawyerId(null)
    setSelected([])
    setChanging(false)
    setErrorMessage(null)
  }

  const handleSearch = async () => {
    if (!lawyer) return false
    setErrorMessage(null)
    setChanging(true)
    try {
      await onSearch?.({
        lawyerId: lawyer.id,
        oabNumber: lawyer.oabNumber,
        source: 'oab',
        uf: lawyer.uf,
      })
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : text.error)
      return false
    }
    setSelected([])
    setChanging(false)
    return false
  }

  const handleImport = async () => {
    setErrorMessage(null)
    try {
      await onImport?.(selected)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : labels.failed)
      return false
    }
    setSelected([])
    return false
  }

  const backButton = (onClick: () => void) => (
    <Button onClick={onClick} type="button" variant="ghost">
      {labels.back}
    </Button>
  )

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next)
    if (!next) reset()
  }

  if (showResults && oab) {
    return (
      <RecordDialog
        cancelLabel={text.close}
        closeLabel={labels.close}
        className={cn(
          className,
          recordDialogLegal1Variants({ part: 'backAtStart' }),
        )}
        errorMessage={errorMessage}
        footerStart={backButton(() => {
          setSelected([])
          setChanging(true)
        })}
        onOpenChange={handleOpenChange}
        onSubmit={handleImport}
        open={open}
        size="large"
        submitDisabled={selected.length === 0}
        submitLabel={text.import}
        submitOnModEnter
        submittingLabel={text.importing}
        title={labels.forms.oab.createTitle}
        titleAncestor={labels.forms.oab.titleAncestor}
      >
        <div className={recordDialogLegal1Variants({ part: 'stack' })}>
          <h3 className={recordDialogLegal1Variants({ part: 'optionTitle' })}>
            {text.heading(
              oab.oab,
              when(oab.searchedAt, 'dateLong'),
              searched?.name,
            )}
          </h3>
          {oab.partial ? (
            <Alert variant="warning">
              <AlertDescription>{text.partial}</AlertDescription>
            </Alert>
          ) : null}
          {oab.items.length === 0 ? (
            <Empty className="py-8 md:py-8">
              <EmptyHeader>
                <EmptyMedia>
                  <IconFrame shape="rounded" size="sm">
                    <MagnifyingGlassIcon aria-hidden />
                  </IconFrame>
                </EmptyMedia>
                <EmptyDescription>
                  <output>{text.empty}</output>
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <LegalRecordOabTable
              items={oab.items}
              labels={text}
              limit={oabLimit}
              onSelectedChange={setSelected}
              selected={selected}
              when={when}
            />
          )}
        </div>
      </RecordDialog>
    )
  }

  return (
    <RecordDialog
      cancelLabel={text.close}
      closeLabel={labels.close}
      className={cn(
        className,
        recordDialogLegal1Variants({ part: 'backAtStart' }),
      )}
      errorMessage={errorMessage}
      footerStart={onBack ? backButton(onBack) : undefined}
      onOpenChange={handleOpenChange}
      onSubmit={handleSearch}
      open={open}
      submitDisabled={!canSearch}
      submitLabel={text.button}
      submitOnModEnter
      submittingLabel={text.searching}
      title={labels.forms.oab.createTitle}
      titleAncestor={labels.forms.oab.titleAncestor}
    >
      <div className={recordDialogLegal1Variants({ part: 'stack' })}>
        {lawyers.length === 0 ? (
          <Empty className="py-8 md:py-8">
            <EmptyHeader>
              <EmptyMedia>
                <IconFrame shape="rounded" size="sm">
                  <UsersIcon aria-hidden />
                </IconFrame>
              </EmptyMedia>
              <EmptyDescription>
                <output>{text.noLawyers}</output>
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid gap-3">
            <div className="grid gap-0.5">
              <Text id={titleId} size="sm" weight="medium">
                {text.lawyersTitle}
              </Text>
              <Text foreground="muted" size="sm">
                {text.lawyersSubtitle}
              </Text>
            </div>
            <div className="overflow-hidden rounded-lg border">
              <RadioGroup
                aria-labelledby={titleId}
                className="gap-0"
                disabled={loading}
                onValueChange={(next) => setLawyerId(String(next))}
                value={lawyerId ?? ''}
              >
                {lawyers.map((item) => (
                  <List
                    className="not-last:border-b has-data-checked:bg-muted/50 has-focus-visible:ring-inset"
                    description={text.lawyerOab(item.oabNumber, item.uf)}
                    key={item.id}
                    leading={<Radio id={item.id} value={item.id} />}
                    media={
                      <Avatar aria-hidden>
                        {item.avatarUrl ? (
                          <AvatarImage alt="" src={item.avatarUrl} />
                        ) : null}
                        <AvatarFallback>{initials(item.name)}</AvatarFallback>
                      </Avatar>
                    }
                    render={({ children, ...props }) => (
                      <label {...props} htmlFor={item.id}>
                        {children}
                      </label>
                    )}
                    title={item.name}
                    variant="plain"
                  />
                ))}
              </RadioGroup>
            </div>
          </div>
        )}
        {loading ? (
          <Empty className="py-8 md:py-8">
            <EmptyHeader>
              <EmptyMedia>
                <Spinner aria-hidden size="default" />
              </EmptyMedia>
              <EmptyDescription>
                <output>{text.loading}</output>
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : null}
        {oab?.status === 'error' ? (
          <Alert variant="error">
            <AlertDescription>{text.error}</AlertDescription>
          </Alert>
        ) : null}
      </div>
    </RecordDialog>
  )
}
