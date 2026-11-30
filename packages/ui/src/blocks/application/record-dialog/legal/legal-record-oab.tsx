import { MagnifyingGlassIcon, UsersIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@tc96/ui/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/ui/avatar'
import { Button } from '@tc96/ui/button'
import { Checkbox } from '@tc96/ui/checkbox'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from '@tc96/ui/empty'
import { formatDate, parseDayOrInstant } from '@tc96/ui/helpers/date'
import { IconFrame } from '@tc96/ui/icon-frame'
import { List } from '@tc96/ui/patterns/list/composition/list/list'
import { RecordDialog } from '@tc96/ui/patterns/records/dialog/composition/record-dialog/record-dialog'
import { Radio, RadioGroup } from '@tc96/ui/radio-group'
import { Spinner } from '@tc96/ui/spinner'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/ui/table'
import { Text } from '@tc96/ui/text'
import { cn } from '@tc96/utils'
import { useId, useState } from 'react'
import type {
  LegalRecordDialogLabels,
  LegalRecordDialogOabItem,
  LegalRecordDialogProps,
} from './types'
import { legalRecordDialogVariants } from './variants'

interface LegalRecordOabProps
  extends Pick<
    LegalRecordDialogProps,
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
  labels: LegalRecordDialogLabels
  onBack?: () => void
}

const columns = [
  'number',
  'court',
  'class',
  'organ',
  'lastPublication',
  'publications',
  'state',
] as const

const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? (words.at(-1)?.[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
}

const isSelectable = (item: LegalRecordDialogOabItem) =>
  item.state === null || item.state === 'failed'

export function LegalRecordOab({
  className,
  labels,
  lawyers,
  locale,
  oab,
  oabLimit = 50,
  onBack,
  onImport,
  onOpenChange,
  onSearch,
  open,
  timeZone,
}: Readonly<LegalRecordOabProps>) {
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

  const toggle = (item: LegalRecordDialogOabItem, checked: boolean) =>
    setSelected((current) =>
      checked
        ? [...current, item.number]
        : current.filter((value) => value !== item.number),
    )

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
        className={className}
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
        <div className={legalRecordDialogVariants({ part: 'stack' })}>
          <h3 className={legalRecordDialogVariants({ part: 'optionTitle' })}>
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8 pe-0">
                    <span className="sr-only">{text.selectColumn}</span>
                  </TableHead>
                  {columns.map((column) => (
                    <TableHead
                      className={cn(
                        'whitespace-normal leading-snug',
                        column === 'publications' && 'text-end',
                      )}
                      key={column}
                    >
                      {text.columns[column]}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {oab.items.map((item) => {
                  const checked = selected.includes(item.number)
                  const blocked =
                    !isSelectable(item) ||
                    (!checked && selected.length >= oabLimit)
                  return (
                    <TableRow key={item.number}>
                      <TableCell className="w-8 pe-0">
                        <Checkbox
                          aria-label={text.select(item.number)}
                          checked={checked}
                          disabled={blocked}
                          onCheckedChange={(next) => toggle(item, next)}
                        />
                      </TableCell>
                      <TableCell>{item.number}</TableCell>
                      <TableCell>{item.court}</TableCell>
                      <TableCell className="min-w-24 whitespace-normal leading-snug">
                        {item.class}
                      </TableCell>
                      <TableCell className="min-w-24 whitespace-normal leading-snug">
                        {item.organ}
                      </TableCell>
                      <TableCell>
                        {when(item.lastPublication, 'dateNumeric')}
                      </TableCell>
                      <TableCell className="text-end tabular-nums">
                        {item.publications}
                      </TableCell>
                      <TableCell className="min-w-24 whitespace-normal leading-snug">
                        {text.states[item.state ?? 'none']}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </div>
      </RecordDialog>
    )
  }

  return (
    <RecordDialog
      cancelLabel={text.close}
      className={className}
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
      <div className={legalRecordDialogVariants({ part: 'stack' })}>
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
                <Spinner aria-hidden className="size-5" />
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
