import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/web'
import { describeMonthDays, startDayOptions } from '../../api/settings.ts'
import { formatRange } from '../../domain/format.ts'
import { financialMonthOf } from '../../domain/months.ts'
import type { Day } from '../../domain/types.ts'

interface StartDaySectionProps {
  family: boolean
  onChange: (startDay: number) => void
  startDay: number
  today: Day
}

const label = 'Dia de início do mês'

export function StartDaySection({
  family,
  onChange,
  startDay,
  today,
}: Readonly<StartDaySectionProps>) {
  const current = financialMonthOf(today, startDay)

  return (
    <SettingsSection
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>{label}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {family
              ? 'Vale para os seus workspaces separados. A casa tem o próprio dia, definido em Workspaces.'
              : 'Vale para os seus workspaces separados.'}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      <SettingsRow
        description={
          <>
            {describeMonthDays('Seu mês', current)} O mês atual é{' '}
            <span className="tabular-nums">{formatRange(current)}</span>
          </>
        }
        endSlot={
          <Select
            items={startDayOptions}
            onValueChange={(next) => {
              if (next) onChange(Number(next))
            }}
            value={String(startDay)}
          >
            <SelectTrigger aria-label={label} className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup listProps={{ 'aria-label': label }}>
              {startDayOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        }
        title="Começa no"
      />
    </SettingsSection>
  )
}
