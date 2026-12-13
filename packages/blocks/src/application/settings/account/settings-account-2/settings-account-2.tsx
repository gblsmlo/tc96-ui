import { Button } from '@tc96/primitives/button'
import { Card } from '@tc96/primitives/card'
import { Gauge } from '@tc96/primitives/gauge'
import { formatAmount } from '@tc96/core/helpers/format'
import { SettingsSectionHeader } from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAccount2Labels } from './labels'
import { SettingsAccount2Skeleton } from './settings-account-2-skeleton'
import type { SettingsAccount2Props } from './types'

/**
 * Billing section: the current plan with its usage gauges. Composes
 * `SettingsSectionHeader`, `Card` and `Gauge`. It takes prepared data, calls the
 * handler and never fetches, filters or stores anything.
 */
export function SettingsAccount2({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  labels: labelsProp,
  locale = 'pt-BR',
  onChangePlan,
  plan,
  usage,
}: Readonly<SettingsAccount2Props>) {
  const labels = { ...defaultSettingsAccount2Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount2Skeleton />,
  })
  const baseId = useId()
  const planId = `settings-account-2-plan-${baseId}`

  return (
    <div
      className={cn('mx-auto flex w-full max-w-2xl flex-col gap-8', className)}
    >
      <section aria-labelledby={planId} className="flex flex-col gap-3">
        <SettingsSectionHeader>
          <Text
            render={<h2 id={planId}>{labels.title}</h2>}
            size="base"
            weight="medium"
          />
        </SettingsSectionHeader>
        {loadState ?? (
          <Card>
            <div className="flex flex-col gap-6 p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <Text
                    foreground="muted"
                    render={<p>{labels.planTitle}</p>}
                    size="sm"
                  />
                  <Text render={<p>{plan.name}</p>} size="lg" weight="medium" />
                  <Text
                    foreground="muted"
                    render={
                      <p>
                        {formatAmount(plan.price, { currency, locale })}{' '}
                        {labels.perMonth} · {labels.renewsOn(plan.renewsOn)}
                      </p>
                    }
                    size="sm"
                  />
                </div>
                {onChangePlan ? (
                  <Button onClick={onChangePlan} size="sm" variant="outline">
                    {labels.changePlan}
                  </Button>
                ) : null}
              </div>
              <ul
                className="flex flex-col gap-4"
                aria-label={labels.usageTitle}
              >
                {usage.map((metric) => (
                  <li key={metric.id}>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-medium text-foreground text-sm"
                          id={`${baseId}-${metric.id}-usage`}
                        >
                          {metric.label}
                        </span>
                        <Text
                          foreground="muted"
                          render={
                            <span>
                              {labels.usage(
                                metric.used,
                                metric.limit,
                                metric.unit,
                              )}
                            </span>
                          }
                          size="sm"
                        />
                      </div>
                      <Gauge
                        aria-labelledby={`${baseId}-${metric.id}-usage`}
                        getAriaValueText={() =>
                          labels.usage(metric.used, metric.limit, metric.unit)
                        }
                        max={metric.limit}
                        value={metric.used}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        )}
      </section>
    </div>
  )
}
