import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Button } from '@tc96/primitives/button'
import { Meter } from '@tc96/primitives/meter'
import { formatAmount } from '@tc96/core/helpers/format'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAccount2Labels } from './labels'
import { SettingsAccount2Skeleton } from './settings-account-2-skeleton'
import type { SettingsAccount2Props } from './types'

/**
 * Billing section: the current plan and one row with a meter per usage limit.
 * Composes `SettingsSection`, `SettingsRow` and `Meter`. It takes prepared data,
 * calls the handler and never fetches, filters or stores anything.
 */
export function SettingsAccount2({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  labels: labelsProp,
  locale: localeProp,
  onChangePlan,
  plan,
  usage,
}: Readonly<SettingsAccount2Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsAccount2Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount2Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
        </SettingsSectionHeader>
      }
    >
      {loadState ?? (
        <>
          <SettingsRow
            description={`${plan.name} · ${formatAmount(plan.price, { currency, locale })} ${labels.perMonth} · ${labels.renewsOn(plan.renewsOn)}`}
            title={labels.planTitle}
            trailing={
              onChangePlan ? (
                <Button onClick={onChangePlan} size="sm" variant="outline">
                  {labels.changePlan}
                </Button>
              ) : undefined
            }
          />
          <ul aria-label={labels.usageTitle} className="divide-y">
            {usage.map((metric) => {
              const text = labels.usage(metric.used, metric.limit, metric.unit)

              return (
                <li key={metric.id}>
                  <SettingsRow
                    description={text}
                    title={metric.label}
                    trailing={
                      <Meter
                        aria-label={metric.label}
                        className="w-24 sm:w-44"
                        getAriaValueText={() => text}
                        max={metric.limit}
                        percent="tip"
                        value={metric.used}
                      />
                    }
                  />
                </li>
              )
            })}
          </ul>
        </>
      )}
    </SettingsSection>
  )
}
