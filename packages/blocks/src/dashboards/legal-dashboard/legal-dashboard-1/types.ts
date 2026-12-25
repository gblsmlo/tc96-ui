import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { DashboardFormatProps } from '../../shared/types'

export interface LegalDashboard1CountMetric {
  count: number
  detail?: string
  href?: string
}

export type LegalDashboard1CaptureState = 'running' | 'simulated' | 'stopped'

export interface LegalDashboard1CaptureMetric {
  detail?: string
  href?: string
  state: LegalDashboard1CaptureState
}

export interface LegalDashboard1Metrics {
  capture?: LegalDashboard1CaptureMetric
  dueSoon?: LegalDashboard1CountMetric
  overdue?: LegalDashboard1CountMetric
  publications?: LegalDashboard1CountMetric
}

export type LegalDashboard1Urgency = 'later' | 'overdue' | 'soon' | 'today'

export interface LegalDashboard1Deadline {
  daysLeft: string
  fatalDate: string
  href?: string
  id: string
  lawsuitTitle: string
  title: string
  urgency: LegalDashboard1Urgency
}

export interface LegalDashboard1Publication {
  availableOn: string
  description: string
  href?: string
  id: string
  title: string
}

export interface LegalDashboard1Appointment {
  href?: string
  id: string
  recordTitle: string
  startsAt: string
  title: string
}

export interface LegalDashboard1Queue {
  count: number
  href?: string
  id: string
  label: string
}

export interface LegalDashboard1DueDay {
  count: number
  date: string
}

export interface LegalDashboard1Links {
  agenda?: string
  deadlines?: string
  publications?: string
}

export interface LegalDashboard1CountSummaryItem {
  count: string
  label: string
}

/**
 * User-visible and screen-reader strings of LegalDashboard1; pass a partial object
 * to override the English defaults.
 */
export interface LegalDashboard1Labels {
  agendaLink: string
  appointmentWhen: (day: string, time: string) => string
  appointmentsEmpty: string
  appointmentsTitle: string
  captureLabel: string
  captureStates: Record<LegalDashboard1CaptureState, string>
  decide: string
  deadlinesEmpty: string
  deadlinesLink: string
  deadlinesTitle: string
  description: string
  dueDaysLabel: string
  dueDaysSummary: (items: LegalDashboard1CountSummaryItem[]) => string
  dueDaysTitle: string
  dueDaysTooltip: (day: string, count: string) => string
  dueSoonLabel: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  export: string
  fatalOn: (lawsuitTitle: string, date: string) => string
  indicators: string
  loading: string
  overdueLabel: string
  period: string
  publicationsEmpty: string
  publicationsLabel: string
  publicationsLink: string
  publicationsTitle: string
  queuesEmpty: string
  queuesLabel: string
  queuesSummary: (items: LegalDashboard1CountSummaryItem[]) => string
  queuesTitle: string
  queuesTooltip: (label: string, count: string) => string
  retry: string
  title: string
}

export interface LegalDashboard1Props extends DashboardFormatProps {
  /** Upcoming appointments listed in their panel. */
  appointments: LegalDashboard1Appointment[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Deadlines listed in their panel. */
  deadlines: LegalDashboard1Deadline[]
  /** Count of items due per day, drawn as columns. */
  dueDays?: LegalDashboard1DueDay[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<LegalDashboard1Labels>
  /** Link targets of the panel headers, one per list. */
  links?: LegalDashboard1Links
  /** Counters rendered as metric cards at the top of the dashboard. */
  metrics?: LegalDashboard1Metrics
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Publications listed in their panel. */
  publications?: LegalDashboard1Publication[]
  /** Items per work queue, drawn as bars. */
  queues: LegalDashboard1Queue[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** IANA time zone used to show appointment times and deadline dates. */
  timeZone?: string
}
