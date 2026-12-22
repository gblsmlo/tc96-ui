import type { Stats7Metric } from '@tc96/blocks/application/stats/stats-7'
import { dashboard4Metrics } from '../../dashboard/fixtures/dashboard-4.ts'

export const stats7Metrics: Stats7Metric[] = dashboard4Metrics.map(
  ({ format, ...metric }) => ({ ...metric, kind: format }),
)
