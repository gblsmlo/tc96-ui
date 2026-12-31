import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Button } from '@tc96/primitives/button'
import { Meter } from '@tc96/primitives/meter'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import type { ReactElement } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { CrmWidget9Skeleton } from './crm-widget-9-skeleton'
import { defaultCrmWidget9Labels } from './labels'
import type { CrmWidget9Outcome, CrmWidget9Props } from './types'

const outcomeTones = {
  lost: 'destructive',
  open: 'primary',
  won: 'success',
} as const satisfies Record<CrmWidget9Outcome | 'open', string>

/** Card with where one opportunity is in the pipeline: the current stage, a bar with one segment per stage, a strip of figures and a button that moves it to the next stage, or wins it in the last one. A won or a lost opportunity shows its result and has no button. */
export function CrmWidget9({
  alert,
  labels: labelsProp,
  onAdvance,
  onWin,
  outcome,
  stage,
  stages,
  stats = [],
  ...props
}: Readonly<CrmWidget9Props>): ReactElement {
  const labels = { ...defaultCrmWidget9Labels, ...labelsProp }
  const current = stages.findIndex(({ id }) => id === stage)
  const next = current < 0 ? undefined : stages[current + 1]
  const last = current >= 0 && current === stages.length - 1
  const reached = outcome === 'won' ? stages.length - 1 : current
  const badge = outcome ? (
    <CardBadge
      label={labels[outcome]}
      tone={outcome === 'won' ? 'success' : 'error'}
    />
  ) : alert ? (
    <CardBadge tone="warning" {...alert} />
  ) : null

  return (
    <Widget
      data-widget="opportunity-progress"
      {...props}
      action={badge}
      density="compact"
      empty={current < 0 ? labels.empty : undefined}
      labels={labels}
      skeleton={<CrmWidget9Skeleton />}
    >
      <Stack gap="3">
        <Stack gap="1">
          <Text
            leading="tight"
            render={<p />}
            size="2xl"
            tracking="tight"
            weight="medium"
          >
            {stages[current]?.label}
          </Text>
          <Text foreground="muted" render={<p />} size="sm">
            {labels.position(current + 1, stages.length)}
          </Text>
        </Stack>
        <Meter
          aria-label={labels.stages}
          getAriaValueText={() => labels.position(current + 1, stages.length)}
          max={stages.length}
          segments={stages.length}
          size="sm"
          tone={outcomeTones[outcome ?? 'open']}
          value={reached + 1}
          variant="segmented"
        />
      </Stack>
      {stats.length > 0 ? (
        <StatList align="center" stats={stats} variant="muted" />
      ) : null}
      {!outcome && next && onAdvance ? (
        <Button onClick={() => onAdvance(next.id)}>
          {labels.advance(next.label)}
        </Button>
      ) : null}
      {!outcome && last && onWin ? (
        <Button onClick={onWin}>{labels.win}</Button>
      ) : null}
    </Widget>
  )
}
