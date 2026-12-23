import {
  Button,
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
  Text,
} from '@tc96/ui/web'
import { describeMonthDays, startDayOptions } from '../../api/settings.ts'
import { formatCents, formatRange } from '../../domain/format.ts'
import { financialMonthOf } from '../../domain/months.ts'
import type { Day, Session, Workspace } from '../../domain/types.ts'
import { splitModeLabels } from '../../vocabulary.ts'
import { sharePreview } from './schemas.ts'

const startDayLabel = 'Dia de início do mês da casa'

interface HomeSectionProps {
  home: Workspace
  /** Undefined for who may not change the home. */
  onChangeStartDay?: (startDay: number) => void
  onEditSplit?: () => void
  members: Session['members']
  today: Day
}

export function HomeSection({
  home,
  members,
  onChangeStartDay,
  onEditSplit,
  today,
}: Readonly<HomeSectionProps>) {
  const startDay = home.monthStartDay ?? 1
  const current = financialMonthOf(today, startDay)
  const { split } = home
  const preview = split ? sharePreview(split) : []

  return (
    <>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>Mês da casa</SettingsSectionTitle>
            <SettingsSectionDescription>
              Vale para todos da família.
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsRow
          description={
            <>
              {describeMonthDays('O mês da casa', current)} O mês atual é{' '}
              <span className="tabular-nums">{formatRange(current)}</span>
            </>
          }
          endSlot={
            onChangeStartDay ? (
              <Select
                items={startDayOptions}
                onValueChange={(next) => {
                  if (next) onChangeStartDay(Number(next))
                }}
                value={String(startDay)}
              >
                <SelectTrigger aria-label={startDayLabel} className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup listProps={{ 'aria-label': startDayLabel }}>
                  {startDayOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            ) : (
              <Text size="sm">Dia {startDay}</Text>
            )
          }
          title="Começa no"
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              onEditSplit ? (
                <Button onClick={onEditSplit} size="sm" variant="outline">
                  Editar divisão
                </Button>
              ) : undefined
            }
          >
            <SettingsSectionTitle>Divisão das despesas</SettingsSectionTitle>
            <SettingsSectionDescription>
              {split ? splitModeLabels[split.mode] : 'Sem divisão definida'}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {split?.shares.map(({ incomeCents, personId }) => (
          <SettingsRow
            description={
              <span className="tabular-nums">
                Renda mensal {formatCents(incomeCents)}
              </span>
            }
            endSlot={
              <Text className="tabular-nums" size="sm" weight="medium">
                {preview.find((share) => share.personId === personId)?.part}
              </Text>
            }
            key={personId}
            title={members.find(({ id }) => id === personId)?.name}
          />
        ))}
      </SettingsSection>
    </>
  )
}
