import {
  ArrowDownIcon,
  ArrowUpIcon,
  CalendarCheckIcon,
  GavelIcon,
  HourglassMediumIcon,
  MinusIcon,
  NewspaperIcon,
  TrayIcon,
  UsersIcon,
  WarningOctagonIcon,
} from '@phosphor-icons/react'
import {
  AppShellInsetSidebar,
  type AppShellInsetSidebarProps,
  type ShellBreadcrumbItem,
  type ShellNavGroup,
} from '@tc96/blocks/application/shell/app-shell-inset-sidebar'
import { Inbox1, type Inbox1Props } from '@tc96/blocks/data/inbox-1'
import { formatAmount } from '@tc96/core/helpers/format'
import { MetricWidget, PageFrame } from '@tc96/patterns'
import { trendDirection } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Badge } from '@tc96/primitives/badge'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactNode } from 'react'

const navigation: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        href: '#inbox',
        icon: <TrayIcon aria-hidden="true" />,
        title: 'Caixa de entrada',
      },
      {
        href: '#matters',
        icon: <GavelIcon aria-hidden="true" />,
        title: 'Processos',
      },
      {
        href: '#deadlines',
        icon: <CalendarCheckIcon aria-hidden="true" />,
        title: 'Prazos',
      },
      {
        href: '#publications',
        icon: <NewspaperIcon aria-hidden="true" />,
        title: 'Publicações',
      },
      {
        href: '#clients',
        icon: <UsersIcon aria-hidden="true" />,
        title: 'Clientes',
      },
    ],
    label: 'Escritório',
  },
]

const breadcrumbs: ShellBreadcrumbItem[] = [
  { href: '#office', label: 'Escritório' },
  { label: 'Caixa de entrada' },
]

export interface InboxTemplateStat {
  /** Change against the previous period as a ratio (`-0.25` reads 25% down); shows the trend badge. */
  change?: number
  /** The count shown on the card. */
  value: number
}

export interface InboxTemplateStats {
  /** Deadlines whose fatal date is due. */
  fatalDeadlines: InboxTemplateStat
  /** Deadlines at risk or stalled. */
  deadlinesAtRisk: InboxTemplateStat
  /** Entries the person has not read yet. */
  unread: InboxTemplateStat
  /** Court publications the person has not read yet. */
  unreadPublications: InboxTemplateStat
}

const indicators: {
  icon: ReactNode
  id: keyof InboxTemplateStats
  label: string
}[] = [
  { icon: <TrayIcon aria-hidden="true" />, id: 'unread', label: 'Não lidas' },
  {
    icon: <WarningOctagonIcon aria-hidden="true" />,
    id: 'fatalDeadlines',
    label: 'Prazos fatais',
  },
  {
    icon: <HourglassMediumIcon aria-hidden="true" />,
    id: 'deadlinesAtRisk',
    label: 'Prazos em risco',
  },
  {
    icon: <NewspaperIcon aria-hidden="true" />,
    id: 'unreadPublications',
    label: 'Publicações não lidas',
  },
]

const countFormat = {
  locale: 'pt-BR',
  maximumFractionDigits: 0,
  style: 'decimal',
} as const

const trendIcons = { down: ArrowDownIcon, flat: MinusIcon, up: ArrowUpIcon }

const trendLabels = { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' }

const trendVariants = {
  down: 'success',
  flat: 'secondary',
  up: 'error',
} as const

function TrendBadge({ value }: Readonly<{ value: number }>) {
  const direction = trendDirection(value)
  const Icon = trendIcons[direction]

  return (
    <Badge
      className="tabular-nums"
      data-direction={direction}
      size="large"
      variant={trendVariants[direction]}
    >
      <Icon aria-hidden="true" />
      <span className="sr-only">{trendLabels[direction]} </span>
      {formatAmount(Math.abs(value), {
        locale: 'pt-BR',
        maximumFractionDigits: 0,
        style: 'percent',
      })}
    </Badge>
  )
}

export interface InboxTemplateProps {
  /** Props of the inbox list: entries, filters, pagination and handlers, all prepared by the app. */
  inbox: Inbox1Props
  /** Props of the app shell, without the navigation, the breadcrumb and the content, which the page owns. */
  shell: Omit<
    AppShellInsetSidebarProps,
    'breadcrumbs' | 'children' | 'navigation'
  >
  /** Name of the period the trends compare against, shown after each badge as `vs. {previousPeriod}`. */
  previousPeriod?: string
  /** Counts and trends of the indicator cards above the inbox, already computed by the app. */
  stats: InboxTemplateStats
}

/**
 * The inbox page of a law office: `AppShellInsetSidebar` with the office navigation (Caixa de entrada active) and the
 * breadcrumb, which names the page (the `h1` is for screen readers only), then a `PageFrame` whose header holds four compact `MetricWidget` indicator cards, each with its icon in an `IconFrame` and a trend `Badge` where a rise is bad (red) and a fall is good (green), and whose content is the `Inbox1` block, the only part that scrolls. The page keeps no state; the
 * workspace, the person, every entry, indicator and handler come through props.
 */
export function InboxTemplate({
  inbox,
  previousPeriod,
  shell,
  stats,
}: Readonly<InboxTemplateProps>) {
  return (
    <AppShellInsetSidebar
      {...shell}
      breadcrumbs={breadcrumbs}
      navigation={navigation}
      scrollArea={false}
    >
      <PageFrame
        header={
          <>
            <h1 className="sr-only">Caixa de entrada</h1>
            <Grid
              className="list-none *:min-w-0 xl:grid-cols-4"
              columns={2}
              gap="4"
              render={<ul aria-label="Resumo" />}
            >
              {indicators.map((indicator) => {
                const { change, value } = stats[indicator.id]
                return (
                  <li key={indicator.id}>
                    <MetricWidget
                      className="h-full"
                      compact
                      changeLabel={
                        change === undefined ? undefined : (
                          <>
                            <TrendBadge value={change} />
                            {previousPeriod ? `vs. ${previousPeriod}` : null}
                          </>
                        )
                      }
                      format={countFormat}
                      icon={
                        <IconFrame shape="rounded">{indicator.icon}</IconFrame>
                      }
                      label={indicator.label}
                      size="sm"
                      value={value}
                    />
                  </li>
                )
              })}
            </Grid>
          </>
        }
      >
        <Inbox1 {...inbox} />
      </PageFrame>
    </AppShellInsetSidebar>
  )
}
