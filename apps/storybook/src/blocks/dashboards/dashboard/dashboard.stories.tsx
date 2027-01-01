import { FunnelSimpleIcon } from '@phosphor-icons/react'
import { FinanceWidget19 } from '@tc96/blocks/widgets/finance-widget/finance-widget-19'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  dashboard1Texts,
  dashboard2Texts,
  dashboard3Texts,
} from '@tc96/locales/pt-BR/blocks/dashboards/dashboard'
import {
  financeWidget1Labels,
  financeWidget19Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/finance-widget'
import {
  Amount,
  AppShell,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellSearch,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellUserMenu,
  AppShellWorkspaceSwitcher,
  BarChart,
  ChartLegend,
  List,
  PageFrame,
  PageFrameGrid,
  PageFrameGridItem,
  type ShellTheme,
  StatusBadge,
  Widget,
  WidgetActivityEntries,
  WidgetPeriodToggle,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Gauge } from '@tc96/primitives/gauge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { Text } from '@tc96/primitives/text'
import { type ReactNode, useState } from 'react'
import preview from '../../../../.storybook/preview'
import {
  FinanceSummary2,
  FinanceSummary3,
} from '../../summary/finance-summary/finance-summary.stories.tsx'
import { LegalSummary1 } from '../../summary/legal-summary/legal-summary.stories.tsx'
import { financeWidget19Args } from '../../widgets/finance-widget/fixtures/finance-widget-19.ts'
import {
  appointments,
  courts,
  deadlines,
  navigation,
  type Queue,
  queues,
  updates,
  updatesClock,
  user,
  workspaces,
} from './fixtures/dashboard-1.tsx'
import {
  cashFlowMonths,
  charges,
  clientMoney,
  financeNavigation,
  partner,
  payables,
} from './fixtures/dashboard-2.tsx'
import {
  budgetCategories,
  homeNavigation,
  homePayables,
  homes,
  homeTransactions,
  member,
  monthSpending,
  spendingCategories,
  transactionCategories,
} from './fixtures/dashboard-3.tsx'

const reais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
  })

const compactReais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
    notation: 'compact',
  })

function EntryRow({
  action,
  amount,
  icon,
  meta,
  name,
  status,
}: {
  action?: ReactNode
  amount: number
  icon: ReactNode
  meta: ReactNode
  name: string
  status?: string
}) {
  return (
    <Stack
      align="center"
      className="group/entry py-2.5 first:pt-0 last:pb-0"
      direction="row"
      gap="3"
      render={<li />}
    >
      <IconFrame color="var(--primary)" shape="rounded" size="sm">
        {icon}
      </IconFrame>
      <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
        <Text size="sm" weight="medium">
          {name}
        </Text>
        <Text foreground="muted" size="xs">
          {meta}
        </Text>
      </Stack>
      {status ? <Badge variant="secondary">{status}</Badge> : null}
      {action ? (
        <span className="sr-only pointer-coarse:not-sr-only group-focus-within/entry:not-sr-only group-hover/entry:not-sr-only">
          {action}
        </span>
      ) : null}
      <Text className="shrink-0" size="sm" weight="semibold">
        <Amount
          format={{ currency: 'BRL', maximumFractionDigits: 0 }}
          value={amount}
        />
      </Text>
    </Stack>
  )
}

/** The first page of an app: a summary on top, the work to do in four columns and what comes next in the two beside them. */
const meta = preview.meta({
  component: AppShell,
  parameters: {
    controls: { disable: true },
    docs: { story: { height: '60rem', inline: false } },
    layout: 'fullscreen',
  },
  title: 'Blocks/Dashboards/Dashboard',
})

/** For a lawyer who starts the day: what is due, where to be and what the courts did. */
export const Dashboard1 = meta.story({
  name: 'Dashboard1',
  render: function Render() {
    const [theme, setTheme] = useState<ShellTheme>('system')
    const [queue, setQueue] = useState<Queue>('next')
    const [courtFilter, setCourtFilter] = useState<readonly string[]>([])
    const { viewSettings } = useVocabulary()

    return (
      <AppShell>
        <AppShellSidebar>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              workspaceId="north"
              workspaces={workspaces}
            />
            <AppShellSearch groups={navigation} />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={navigation} />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              onSignOut={() => undefined}
              onThemeChange={setTheme}
              theme={theme}
              user={user}
            />
          </AppShellSidebarFooter>
        </AppShellSidebar>
        <AppShellMain>
          <AppShellMainHeader
            breadcrumbs={[{ label: dashboard1Texts.title }]}
          />
          <AppShellMainBody>
            <PageFrame container="xl" header={<LegalSummary1.Component />}>
              <PageFrameGrid>
                <PageFrameGridItem span={4}>
                  <Widget
                    className="flex-1"
                    action={
                      <WidgetPeriodToggle
                        aria-label={dashboard1Texts.deadlines.queue}
                        onValueChange={setQueue}
                        options={queues}
                        value={queue}
                      />
                    }
                    density="compact"
                    labels={dashboard1Texts.deadlines}
                    title={dashboard1Texts.deadlines.title}
                  >
                    <Stack
                      gap="0"
                      render={
                        <ul aria-label={dashboard1Texts.deadlines.title} />
                      }
                    >
                      {deadlines
                        .filter((deadline) => deadline.queues.includes(queue))
                        .map((deadline) => (
                          <List
                            actions={
                              <StatusBadge status={deadline.status}>
                                {deadline.left}
                              </StatusBadge>
                            }
                            description={deadline.case}
                            key={deadline.id}
                            render={<li />}
                            title={deadline.title}
                            variant="grouped"
                          />
                        ))}
                    </Stack>
                  </Widget>
                </PageFrameGridItem>
                <PageFrameGridItem span={2}>
                  <Widget
                    action={
                      <Button
                        className="my-0.75"
                        render={<a href="#agenda" />}
                        size="sm"
                        variant="ghost"
                      >
                        {dashboard1Texts.appointments.openAll}
                      </Button>
                    }
                    density="compact"
                    labels={dashboard1Texts.appointments}
                    title={dashboard1Texts.appointments.title}
                  >
                    <Stack
                      gap="0"
                      render={
                        <ul aria-label={dashboard1Texts.appointments.title} />
                      }
                    >
                      {appointments.map((appointment) => (
                        <List
                          description={appointment.description}
                          icon={appointment.icon}
                          key={appointment.id}
                          render={<li />}
                          title={appointment.title}
                          variant="grouped"
                        />
                      ))}
                    </Stack>
                  </Widget>
                  <Widget
                    className="flex-1"
                    action={
                      <Menu>
                        <MenuTrigger
                          render={
                            <Button
                              aria-label={
                                courtFilter.length
                                  ? `${dashboard1Texts.updates.filter} (${courtFilter.length})`
                                  : dashboard1Texts.updates.filter
                              }
                              size={courtFilter.length ? 'sm' : 'icon-sm'}
                              variant="ghost"
                            />
                          }
                        >
                          <FunnelSimpleIcon aria-hidden="true" />
                          {courtFilter.length ? (
                            <Badge aria-hidden="true">
                              {courtFilter.length}
                            </Badge>
                          ) : null}
                        </MenuTrigger>
                        <MenuPopup align="end">
                          <MenuGroup>
                            <MenuGroupLabel>
                              {dashboard1Texts.updates.court}
                            </MenuGroupLabel>
                            {courts.map((court) => (
                              <MenuCheckboxItem
                                checked={courtFilter.includes(court.id)}
                                key={court.id}
                                onCheckedChange={(checked) =>
                                  setCourtFilter(
                                    checked
                                      ? [...courtFilter, court.id]
                                      : courtFilter.filter(
                                          (id) => id !== court.id,
                                        ),
                                  )
                                }
                              >
                                {court.label}
                              </MenuCheckboxItem>
                            ))}
                          </MenuGroup>
                          <MenuSeparator />
                          <MenuItem
                            disabled={courtFilter.length === 0}
                            onClick={() => setCourtFilter([])}
                          >
                            {viewSettings.clearFilters}
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    }
                    density="compact"
                    labels={dashboard1Texts.updates}
                    title={dashboard1Texts.updates.title}
                  >
                    <WidgetActivityEntries
                      aria-label={dashboard1Texts.updates.title}
                      emptyLabel={dashboard1Texts.updates.empty}
                      entries={updates.filter(
                        ({ actor }) =>
                          courtFilter.length === 0 ||
                          courtFilter.includes(actor.id),
                      )}
                      now={updatesClock.now}
                      timeZone={updatesClock.timeZone}
                    />
                  </Widget>
                </PageFrameGridItem>
              </PageFrameGrid>
            </PageFrame>
          </AppShellMainBody>
        </AppShellMain>
      </AppShell>
    )
  },
})

/** For a partner who looks after the money: whether the next months hold, who to charge, what to pay and what belongs to clients. */
export const Dashboard2 = meta.story({
  name: 'Dashboard2',
  render: function Render() {
    const [theme, setTheme] = useState<ShellTheme>('system')
    const { cashFlow, tabs } = dashboard2Texts

    return (
      <AppShell>
        <AppShellSidebar>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              workspaceId="north"
              workspaces={workspaces}
            />
            <AppShellSearch groups={financeNavigation} />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={financeNavigation} />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              onSignOut={() => undefined}
              onThemeChange={setTheme}
              theme={theme}
              user={partner}
            />
          </AppShellSidebarFooter>
        </AppShellSidebar>
        <AppShellMain>
          <AppShellMainHeader
            breadcrumbs={[{ label: dashboard2Texts.title }]}
          />
          <AppShellMainBody>
            <PageFrame container="xl" header={<FinanceSummary3.Component />}>
              <PageFrameGrid>
                <PageFrameGridItem span={4}>
                  <Widget
                    className="flex-1"
                    action={
                      <Button
                        render={<a href="#fluxo-de-caixa" />}
                        size="sm"
                        variant="ghost"
                      >
                        {cashFlow.openAll}
                      </Button>
                    }
                    density="compact"
                    labels={cashFlow}
                    title={cashFlow.title}
                  >
                    <BarChart
                      ariaLabel={cashFlow.chart}
                      data={cashFlowMonths}
                      formatValue={reais}
                      height={474}
                      isProjected={(month) => month.forecast}
                      series={[
                        {
                          color: 'var(--chart-1)',
                          id: 'income',
                          label: cashFlow.income,
                          value: (month) => month.income,
                        },
                        {
                          color: 'var(--chart-2)',
                          id: 'expenses',
                          label: cashFlow.expenses,
                          value: (month) => month.expenses,
                        },
                      ]}
                      formatAxisValue={compactReais}
                      x={(month) =>
                        formatDate(month.month, 'monthName', {
                          locale: 'pt-BR',
                        })
                      }
                    />
                    <ChartLegend
                      className="justify-center"
                      items={[
                        {
                          color: 'var(--chart-1)',
                          id: 'income',
                          label: cashFlow.income,
                        },
                        {
                          color: 'var(--chart-2)',
                          id: 'expenses',
                          label: cashFlow.expenses,
                        },
                        {
                          color: 'var(--muted-foreground)',
                          id: 'forecast',
                          label: cashFlow.forecast,
                          marker: 'dashed',
                        },
                      ]}
                    />
                  </Widget>
                </PageFrameGridItem>
                <PageFrameGridItem span={2}>
                  <Widget
                    aria-label={tabs.title}
                    className="flex-1"
                    density="compact"
                  >
                    <Tabs className="gap-4" defaultValue="charges">
                      <TabsList aria-label={tabs.title} className="mx-auto">
                        <TabsTab value="charges">{tabs.charges}</TabsTab>
                        <TabsTab value="payables">{tabs.payables}</TabsTab>
                        <TabsTab value="clientMoney">
                          {tabs.clientMoney}
                        </TabsTab>
                      </TabsList>
                      <TabsPanel value="charges">
                        <Stack gap="3">
                          <Stack
                            align="center"
                            direction="row"
                            gap="3"
                            justify="between"
                          >
                            <Text foreground="muted" size="sm">
                              {dashboard2Texts.charges.caption}
                            </Text>
                            <Button
                              render={<a href="#cobranca" />}
                              size="sm"
                              variant="ghost"
                            >
                              {dashboard2Texts.charges.openAll}
                            </Button>
                          </Stack>
                          <Stack
                            className="divide-y divide-border/40"
                            gap="0"
                            render={<ul aria-label={tabs.charges} />}
                          >
                            {charges.map((charge) => (
                              <EntryRow
                                action={
                                  <Button
                                    aria-label={dashboard2Texts.charges.chargeFrom.replace(
                                      '{client}',
                                      charge.client,
                                    )}
                                    size="sm"
                                    variant="outline"
                                  >
                                    {dashboard2Texts.charges.charge}
                                  </Button>
                                }
                                amount={charge.amount}
                                icon={charge.icon}
                                key={charge.id}
                                meta={
                                  <>
                                    <Text
                                      foreground={
                                        charge.overdue ? 'destructive' : 'muted'
                                      }
                                      size="xs"
                                    >
                                      {charge.due}
                                    </Text>
                                    {' · '}
                                    {dashboard2Texts.charges.installment
                                      .replace(
                                        '{number}',
                                        String(charge.installment.number),
                                      )
                                      .replace(
                                        '{count}',
                                        String(charge.installment.count),
                                      )}
                                  </>
                                }
                                name={charge.client}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </TabsPanel>
                      <TabsPanel value="payables">
                        <Stack gap="3">
                          <Stack
                            align="center"
                            direction="row"
                            gap="3"
                            justify="between"
                          >
                            <Text foreground="muted" size="sm">
                              {dashboard2Texts.payables.caption}
                            </Text>
                            <Button
                              render={<a href="#lancamentos" />}
                              size="sm"
                              variant="ghost"
                            >
                              {dashboard2Texts.payables.openAll}
                            </Button>
                          </Stack>
                          <Stack
                            className="divide-y divide-border/40"
                            gap="0"
                            render={<ul aria-label={tabs.payables} />}
                          >
                            {payables.map((payable) => (
                              <EntryRow
                                amount={payable.amount}
                                icon={payable.icon}
                                key={payable.id}
                                meta={payable.due}
                                name={payable.name}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </TabsPanel>
                      <TabsPanel value="clientMoney">
                        <Stack gap="3">
                          <Stack
                            align="center"
                            direction="row"
                            gap="3"
                            justify="between"
                          >
                            <Text foreground="muted" size="sm">
                              {dashboard2Texts.clientMoney.caption.replace(
                                '{amount}',
                                reais(clientMoney.total),
                              )}
                            </Text>
                            <Button
                              render={<a href="#valores-de-clientes" />}
                              size="sm"
                              variant="ghost"
                            >
                              {dashboard2Texts.clientMoney.openAll}
                            </Button>
                          </Stack>
                          <Stack
                            className="divide-y divide-border/40"
                            gap="0"
                            render={<ul aria-label={tabs.clientMoney} />}
                          >
                            {clientMoney.held.map((money) => (
                              <EntryRow
                                amount={money.amount}
                                icon={money.icon}
                                key={money.id}
                                meta={money.origin}
                                name={money.client}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </TabsPanel>
                    </Tabs>
                  </Widget>
                </PageFrameGridItem>
              </PageFrameGrid>
            </PageFrame>
          </AppShellMainBody>
        </AppShellMain>
      </AppShell>
    )
  },
})

/** For who opens the app to decide: what can still be spent, what is left to pay and where the money goes. */
export const Dashboard3 = meta.story({
  name: 'Dashboard3',
  render: function Render() {
    const [theme, setTheme] = useState<ShellTheme>('system')
    const [home, setHome] = useState('home')
    const [month, setMonth] = useState('2026-12')
    const [categories, setCategories] = useState<readonly string[]>([])
    const { collection, viewSettings } = useVocabulary()
    const [calendarFilter, setCalendarFilter] = useState<readonly string[]>([])
    const { budget, calendar, payables, tabs, transactions } = dashboard3Texts
    const calendarCategories = [
      ...financeWidget19Args.categories,
      ...spendingCategories,
    ]
    const kindFilter = calendarFilter.filter((value) => value in calendar.kinds)
    const inCalendar = (
      kind: keyof typeof calendar.kinds,
      categoryId: string,
    ) =>
      (kindFilter.length === 0 || kindFilter.includes(kind)) &&
      (calendarFilter.length === kindFilter.length ||
        calendarFilter.includes(categoryId))
    const toggleCalendarFilter = (value: string, checked: boolean) =>
      setCalendarFilter(
        checked
          ? [...calendarFilter, value]
          : calendarFilter.filter((other) => other !== value),
      )
    const shown = categories.length
      ? homeTransactions.filter(({ category }) => categories.includes(category))
      : homeTransactions

    return (
      <AppShell>
        <AppShellSidebar>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              onWorkspaceChange={setHome}
              workspaceId={home}
              workspaces={homes}
            />
            <AppShellSearch groups={homeNavigation} />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={homeNavigation} />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              onSignOut={() => undefined}
              onThemeChange={setTheme}
              theme={theme}
              user={member}
            />
          </AppShellSidebarFooter>
        </AppShellSidebar>
        <AppShellMain>
          <AppShellMainHeader
            breadcrumbs={[{ label: dashboard3Texts.title }]}
          />
          <AppShellMainBody>
            <PageFrame container="xl" header={<FinanceSummary2.Component />}>
              <PageFrameGrid>
                <PageFrameGridItem span={4}>
                  <FinanceWidget19
                    className="flex-1"
                    actions={[
                      { id: 'contas', label: calendar.actions.bills },
                      {
                        id: 'transacoes',
                        label: calendar.actions.transactions,
                      },
                    ]}
                    actionsLabel={collection.moreActions}
                    bills={financeWidget19Args.bills.filter(({ categoryId }) =>
                      inCalendar('bills', categoryId),
                    )}
                    categories={calendarCategories}
                    filter={
                      <Menu>
                        <MenuTrigger
                          render={
                            <Button
                              aria-label={
                                calendarFilter.length
                                  ? `${calendar.filter} (${calendarFilter.length})`
                                  : calendar.filter
                              }
                              size={calendarFilter.length ? 'sm' : 'icon-sm'}
                              variant="ghost"
                            />
                          }
                        >
                          <FunnelSimpleIcon aria-hidden="true" />
                          {calendarFilter.length ? (
                            <Badge aria-hidden="true">
                              {calendarFilter.length}
                            </Badge>
                          ) : null}
                        </MenuTrigger>
                        <MenuPopup align="end">
                          <MenuGroup>
                            <MenuGroupLabel>{calendar.show}</MenuGroupLabel>
                            {Object.entries(calendar.kinds).map(
                              ([id, label]) => (
                                <MenuCheckboxItem
                                  checked={calendarFilter.includes(id)}
                                  key={id}
                                  onCheckedChange={(checked) =>
                                    toggleCalendarFilter(id, checked)
                                  }
                                >
                                  {label}
                                </MenuCheckboxItem>
                              ),
                            )}
                          </MenuGroup>
                          <MenuSeparator />
                          <MenuGroup>
                            <MenuGroupLabel>{calendar.category}</MenuGroupLabel>
                            {calendarCategories.map(({ id, label }) => (
                              <MenuCheckboxItem
                                checked={calendarFilter.includes(id)}
                                key={id}
                                onCheckedChange={(checked) =>
                                  toggleCalendarFilter(id, checked)
                                }
                              >
                                {label}
                              </MenuCheckboxItem>
                            ))}
                          </MenuGroup>
                          <MenuSeparator />
                          <MenuItem
                            disabled={calendarFilter.length === 0}
                            onClick={() => setCalendarFilter([])}
                          >
                            {viewSettings.clearFilters}
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    }
                    format={{ currency: 'BRL', locale: 'pt-BR' }}
                    labels={financeWidget19Labels}
                    month={month}
                    onActionSelect={(id) => {
                      window.location.hash = id
                    }}
                    onMonthChange={setMonth}
                    title={calendar.title}
                    transactions={monthSpending.filter(({ categoryId }) =>
                      inCalendar('transactions', categoryId),
                    )}
                  />
                </PageFrameGridItem>
                <PageFrameGridItem
                  className="-order-1 @4xl/page-frame:order-none"
                  span={2}
                >
                  <Widget
                    aria-label={tabs.title}
                    className="flex-1"
                    density="compact"
                  >
                    <Tabs className="gap-4" defaultValue="payables">
                      <TabsList aria-label={tabs.title} className="mx-auto">
                        <TabsTab value="payables">{tabs.payables}</TabsTab>
                        <TabsTab value="budget">{tabs.budget}</TabsTab>
                        <TabsTab value="transactions">
                          {tabs.transactions}
                        </TabsTab>
                      </TabsList>
                      <TabsPanel value="payables">
                        <Stack gap="3">
                          <Stack
                            align="center"
                            direction="row"
                            gap="3"
                            justify="between"
                          >
                            <Text foreground="muted" size="sm">
                              {payables.caption}
                            </Text>
                            <Button
                              render={<a href="#contas" />}
                              size="sm"
                              variant="ghost"
                            >
                              {payables.openAll}
                            </Button>
                          </Stack>
                          <Stack
                            className="divide-y divide-border/40"
                            gap="0"
                            render={<ul aria-label={tabs.payables} />}
                          >
                            {homePayables.map((payable) => (
                              <EntryRow
                                amount={payable.amount}
                                icon={payable.icon}
                                key={payable.id}
                                meta={payables.due.replace(
                                  '{date}',
                                  formatDate(payable.due, 'day', {
                                    locale: 'pt-BR',
                                  }),
                                )}
                                name={payable.name}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </TabsPanel>
                      <TabsPanel value="budget">
                        <Stack gap="3">
                          <Stack
                            align="center"
                            direction="row"
                            gap="3"
                            justify="between"
                          >
                            <Text foreground="muted" size="sm">
                              {budget.caption}
                            </Text>
                            <Button
                              render={<a href="#orcamento" />}
                              size="sm"
                              variant="ghost"
                            >
                              {budget.openAll}
                            </Button>
                          </Stack>
                          <Stack
                            gap="6"
                            render={<ul aria-label={tabs.budget} />}
                          >
                            {budgetCategories.map((category) => (
                              <Stack
                                align="center"
                                direction="row"
                                gap="3"
                                key={category.id}
                                render={<li />}
                              >
                                <IconFrame
                                  color="var(--primary)"
                                  shape="rounded"
                                  size="sm"
                                >
                                  {category.icon}
                                </IconFrame>
                                <Stack className="min-w-0 flex-1">
                                  <Stack
                                    align="baseline"
                                    className="gap-x-3"
                                    direction="row"
                                    gap="0"
                                    justify="between"
                                    wrap
                                  >
                                    <Text size="sm" truncate weight="medium">
                                      {category.label}
                                    </Text>
                                    <Text
                                      className="shrink-0 tabular-nums"
                                      foreground={
                                        category.over ? 'destructive' : 'muted'
                                      }
                                      size="sm"
                                    >
                                      {(category.over
                                        ? financeWidget1Labels.over
                                        : financeWidget1Labels.left
                                      )
                                        .replace(
                                          '{amount}',
                                          reais(category.over ?? category.left),
                                        )
                                        .replace(
                                          '{limit}',
                                          reais(category.limit),
                                        )}
                                    </Text>
                                  </Stack>
                                  <Gauge
                                    aria-label={category.label}
                                    max={category.limit}
                                    tone={
                                      category.over ? 'destructive' : 'primary'
                                    }
                                    value={category.spent}
                                  />
                                </Stack>
                              </Stack>
                            ))}
                          </Stack>
                        </Stack>
                      </TabsPanel>
                      <TabsPanel value="transactions">
                        <Stack gap="3">
                          <Stack
                            align="center"
                            direction="row"
                            gap="3"
                            justify="between"
                          >
                            <Text foreground="muted" size="sm">
                              {transactions.caption}
                            </Text>
                            <Stack align="center" direction="row" gap="1">
                              <Button
                                render={<a href="#transacoes" />}
                                size="sm"
                                variant="ghost"
                              >
                                {transactions.openAll}
                              </Button>
                              <Menu>
                                <MenuTrigger
                                  render={
                                    <Button
                                      aria-label={
                                        categories.length
                                          ? `${transactions.filter} (${categories.length})`
                                          : transactions.filter
                                      }
                                      size={
                                        categories.length ? 'sm' : 'icon-sm'
                                      }
                                      variant="ghost"
                                    />
                                  }
                                >
                                  <FunnelSimpleIcon aria-hidden="true" />
                                  {categories.length ? (
                                    <Badge aria-hidden="true">
                                      {categories.length}
                                    </Badge>
                                  ) : null}
                                </MenuTrigger>
                                <MenuPopup align="end">
                                  <MenuGroup>
                                    <MenuGroupLabel>
                                      {transactions.category}
                                    </MenuGroupLabel>
                                    {transactionCategories.map((category) => (
                                      <MenuCheckboxItem
                                        checked={categories.includes(category)}
                                        key={category}
                                        onCheckedChange={(checked) =>
                                          setCategories(
                                            checked
                                              ? [...categories, category]
                                              : categories.filter(
                                                  (other) => other !== category,
                                                ),
                                          )
                                        }
                                      >
                                        {category}
                                      </MenuCheckboxItem>
                                    ))}
                                  </MenuGroup>
                                  <MenuSeparator />
                                  <MenuItem
                                    disabled={categories.length === 0}
                                    onClick={() => setCategories([])}
                                  >
                                    {viewSettings.clearFilters}
                                  </MenuItem>
                                </MenuPopup>
                              </Menu>
                            </Stack>
                          </Stack>
                          <Stack
                            className="divide-y divide-border/40"
                            gap="0"
                            render={<ul aria-label={tabs.transactions} />}
                          >
                            {shown.map((transaction) => (
                              <EntryRow
                                amount={transaction.amount}
                                icon={transaction.icon}
                                key={transaction.id}
                                meta={`${transaction.category} · ${transaction.day}`}
                                name={transaction.name}
                                status={transaction.status}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </TabsPanel>
                    </Tabs>
                  </Widget>
                </PageFrameGridItem>
              </PageFrameGrid>
            </PageFrame>
          </AppShellMainBody>
        </AppShellMain>
      </AppShell>
    )
  },
})
