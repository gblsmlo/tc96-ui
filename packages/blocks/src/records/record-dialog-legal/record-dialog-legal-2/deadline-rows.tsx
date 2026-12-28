import {
  ArrowsClockwiseIcon,
  CalendarBlankIcon,
  CalendarCheckIcon,
  ChatTextIcon,
  GavelIcon,
  HashIcon,
  type Icon as PhosphorIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  calendarDateFromDate,
  calendarDateKey,
  calendarDateToDate,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { DateProperty } from '@tc96/patterns/properties/display/date/date-property'
import { PersonProperty } from '@tc96/patterns/properties/display/person/person-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/record-group/composition/record-group-row/record-group-row'
import { Input } from '@tc96/primitives/input'
import { Switch } from '@tc96/primitives/switch'
import type { ReactNode } from 'react'
import { CUSTOM_KIND, type DeadlineDraft, kindOf } from './deadline-draft'
import type {
  RecordDialogLegal2FieldId,
  RecordDialogLegal2Kind,
  RecordDialogLegal2Labels,
  RecordDialogLegal2Person,
  RecordDialogLegal2Regime,
} from './types'
import { recordDialogLegal2Variants } from './variants'

const REASON_LENGTH = 500
const MAX_DAYS = 365

const dateKey = (date: Date) => calendarDateKey(calendarDateFromDate(date))

const upTo = (date: string | null) => {
  const day = date === null ? null : parseCalendarDateKey(date)
  return day ? { disabled: { after: calendarDateToDate(day) } } : undefined
}

interface DeadlineRowsProps {
  draft: DeadlineDraft
  kinds: readonly RecordDialogLegal2Kind[]
  labels: RecordDialogLegal2Labels
  locale: string
  onChange: (patch: Partial<DeadlineDraft>) => void
  owners: readonly RecordDialogLegal2Person[]
}

/** The rows of the deadline: what the count needs, or the two dates typed by hand. Internal to `RecordDialogLegal2`. */
export function DeadlineRows({
  draft,
  kinds,
  labels,
  locale,
  onChange,
  owners,
}: Readonly<DeadlineRowsProps>) {
  const kind = kindOf(draft, kinds)

  const row = (
    id: RecordDialogLegal2FieldId,
    Icon: PhosphorIcon,
    control: ReactNode,
    missing = false,
  ) => (
    <RecordGroupRow
      emptyTone="muted"
      key={id}
      label={labels.fields[id].label}
      labelWidth="wide"
      leading={<Icon aria-hidden />}
    >
      {control}
      {missing ? (
        <span className={recordDialogLegal2Variants({ part: 'required' })}>
          {labels.required}
        </span>
      ) : null}
    </RecordGroupRow>
  )

  const date = (
    id: 'availableOn' | 'fatalDate' | 'internalDate',
    onValueChange: (value: string | null) => void,
  ) => (
    <DateProperty
      allowClear={id === 'internalDate'}
      ariaLabel={labels.fields[id].label}
      calendarProps={id === 'internalDate' ? upTo(draft.fatalDate) : undefined}
      labels={{ fallback: labels.fields[id].fallback }}
      locale={locale}
      onValueChange={onValueChange}
      serializeDate={dateKey}
      value={draft[id]}
      variant="plain"
    />
  )

  const reason = (id: 'doublingReason' | 'manualReason') => (
    <Input
      aria-label={labels.fields[id].label}
      aria-required
      className="[&_input]:px-0"
      maxLength={REASON_LENGTH}
      onChange={(event) => onChange({ [id]: event.target.value })}
      placeholder={labels.fields[id].fallback}
      size="sm"
      unstyled
      value={draft[id] ?? ''}
    />
  )

  const owner = row(
    'owner',
    UserIcon,
    <PersonProperty
      ariaLabel={labels.fields.owner.label}
      onValueChange={(ownerId) => onChange({ ownerId })}
      options={owners}
      placeholder={labels.fields.owner.fallback}
      value={draft.ownerId}
      variant="plain"
    />,
    draft.ownerId === null,
  )

  if (draft.manual)
    return (
      <RecordGroup collapsible={false}>
        {row(
          'fatalDate',
          CalendarCheckIcon,
          date('fatalDate', (fatalDate) =>
            onChange({
              fatalDate,
              internalDate:
                fatalDate !== null &&
                draft.internalDate !== null &&
                draft.internalDate > fatalDate
                  ? null
                  : draft.internalDate,
            }),
          ),
          draft.fatalDate === null,
        )}
        {row(
          'internalDate',
          CalendarBlankIcon,
          date('internalDate', (internalDate) => onChange({ internalDate })),
        )}
        {row(
          'manualReason',
          ChatTextIcon,
          reason('manualReason'),
          !draft.manualReason?.trim(),
        )}
        {owner}
      </RecordGroup>
    )

  const pickKind = (kindId: string | null) =>
    onChange(
      kindId === CUSTOM_KIND && draft.customDays === null && kind
        ? { customDays: kind.days, kindId, regime: kind.regime }
        : { kindId },
    )

  return (
    <RecordGroup collapsible={false}>
      {row(
        'kind',
        GavelIcon,
        <SelectProperty
          ariaLabel={labels.fields.kind.label}
          onValueChange={pickKind}
          options={[
            ...kinds.map(({ days, id, label, regime }) => ({
              label: `${label} · ${labels.count.days(days, regime)}`,
              value: id,
            })),
            { label: labels.custom, value: CUSTOM_KIND },
          ]}
          placeholder={labels.fields.kind.fallback}
          value={kind?.id ?? CUSTOM_KIND}
          variant="plain"
        />,
      )}
      {kind
        ? null
        : row(
            'custom',
            HashIcon,
            <>
              <Input
                aria-label={labels.customDays}
                aria-required
                className="w-8 [&_input]:px-0"
                inputMode="numeric"
                onChange={(event) => {
                  const days = Number(event.target.value.replace(/\D/g, ''))
                  onChange({ customDays: Math.min(days, MAX_DAYS) || null })
                }}
                placeholder={labels.fields.custom.fallback}
                size="sm"
                unstyled
                value={draft.customDays ?? ''}
              />
              <SelectProperty
                ariaLabel={labels.regime}
                onValueChange={(regime) =>
                  onChange({ regime: regime as RecordDialogLegal2Regime })
                }
                options={(['business', 'calendar'] as const).map((value) => ({
                  label: labels.regimes[value],
                  value,
                }))}
                value={draft.regime}
                variant="plain"
              />
            </>,
            draft.customDays === null,
          )}
      {row(
        'availableOn',
        CalendarBlankIcon,
        date('availableOn', (availableOn) => onChange({ availableOn })),
        draft.availableOn === null,
      )}
      {row(
        'doubled',
        ArrowsClockwiseIcon,
        <Switch
          aria-label={labels.fields.doubled.label}
          checked={draft.doubled}
          onCheckedChange={(doubled) => onChange({ doubled })}
        />,
      )}
      {draft.doubled
        ? row(
            'doublingReason',
            ChatTextIcon,
            reason('doublingReason'),
            !draft.doublingReason?.trim(),
          )
        : null}
      {owner}
    </RecordGroup>
  )
}
