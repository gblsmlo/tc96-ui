import type { RenderLink } from '@tc96/primitives/render-anchor'
import type {
  DashboardBreadcrumbItem,
  DashboardFormatProps,
} from '../shared/types'

export interface Dashboard5CountMetric {
  count: number
  detail?: string
  href?: string
}

export type Dashboard5CaptureState = 'running' | 'simulated' | 'stopped'

export interface Dashboard5CaptureMetric {
  detail?: string
  href?: string
  state: Dashboard5CaptureState
}

export interface Dashboard5Metrics {
  capture?: Dashboard5CaptureMetric
  dueSoon?: Dashboard5CountMetric
  overdue?: Dashboard5CountMetric
  publications?: Dashboard5CountMetric
}

export type Dashboard5Urgency = 'later' | 'overdue' | 'soon' | 'today'

export interface Dashboard5Deadline {
  daysLeft: string
  fatalDate: string
  href?: string
  id: string
  lawsuitTitle: string
  title: string
  urgency: Dashboard5Urgency
}

export interface Dashboard5Publication {
  availableOn: string
  description: string
  href?: string
  id: string
  title: string
}

export interface Dashboard5Appointment {
  href?: string
  id: string
  recordTitle: string
  startsAt: string
  title: string
}

export interface Dashboard5Queue {
  count: number
  href?: string
  id: string
  label: string
}

export interface Dashboard5DueDay {
  count: number
  date: string
}

export interface Dashboard5Links {
  agenda?: string
  deadlines?: string
  publications?: string
}

export interface Dashboard5CountSummaryItem {
  count: string
  label: string
}

/**
 * User-visible and screen-reader strings of Dashboard5; pass a partial object
 * to override the pt-BR defaults.
 */
export interface Dashboard5Labels {
  agendaLink: string
  appointmentWhen: (day: string, time: string) => string
  appointmentsEmpty: string
  appointmentsTitle: string
  breadcrumb: string
  captureLabel: string
  captureStates: Record<Dashboard5CaptureState, string>
  decide: string
  deadlinesEmpty: string
  deadlinesLink: string
  deadlinesTitle: string
  description: string
  dueDaysLabel: string
  dueDaysSummary: (items: Dashboard5CountSummaryItem[]) => string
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
  queuesSummary: (items: Dashboard5CountSummaryItem[]) => string
  queuesTitle: string
  queuesTooltip: (label: string, count: string) => string
  retry: string
  title: string
}

export interface Dashboard5Props extends DashboardFormatProps {
  /** Upcoming appointments listed in their panel. */
  appointments: Dashboard5Appointment[]
  /** Trail rendered above the title; the last item is the current page. */
  breadcrumbs?: DashboardBreadcrumbItem[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Deadlines listed in their panel. */
  deadlines: Dashboard5Deadline[]
  /** Count of items due per day, drawn as columns. */
  dueDays?: Dashboard5DueDay[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Dashboard5Labels>
  /** Link targets of the panel headers, one per list. */
  links?: Dashboard5Links
  /** Counters rendered as metric cards at the top of the dashboard. */
  metrics?: Dashboard5Metrics
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Publications listed in their panel. */
  publications?: Dashboard5Publication[]
  /** Items per work queue, drawn as bars. */
  queues: Dashboard5Queue[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** IANA time zone used to show appointment times and deadline dates. */
  timeZone?: string
}
