import {
  ArrowRightIcon,
  FunnelSimpleIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '@phosphor-icons/react'
import { FinanceWidget18 as FinanceWidget18Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-18'
import { FinanceWidget19 as FinanceWidget19Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-19'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  financeWidget1Labels,
  financeWidget2Labels,
  financeWidget3Labels,
  financeWidget4Labels,
  financeWidget5Labels,
  financeWidget6Labels,
  financeWidget7Labels,
  financeWidget9Labels,
  financeWidget10Labels,
  financeWidget11Labels,
  financeWidget12Labels,
  financeWidget13Labels,
  financeWidget14Labels,
  financeWidget15Labels,
  financeWidget16Labels,
  financeWidget17Labels,
  financeWidget18Labels,
  financeWidget19Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/finance-widget'
import {
  Amount,
  AreaChart,
  BarChart,
  ChartLegend,
  StatList,
  StatusBadge,
  TrendIndicator,
  Widget,
  WidgetPeriodToggle,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Gauge } from '@tc96/primitives/gauge'
import { IconFrame } from '@tc96/primitives/icon-frame'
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
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { Progress } from '@tc96/primitives/progress'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Slider } from '@tc96/primitives/slider'
import { Stack } from '@tc96/primitives/stack'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { type CSSProperties, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { financeWidget18Args } from './fixtures/finance-widget-18.ts'
import { financeWidget19Args } from './fixtures/finance-widget-19.ts'
import {
  allowanceRequest,
  allowances,
  assetChanges,
  type AssetPeriod,
  assetPeriods,
  assets,
  balance,
  budget,
  cashFlow,
  expenseCategories,
  expenses,
  financeControls,
  freeToSpend,
  goal,
  goalPlans,
  invoices,
  marketShare,
  monthParts,
  movers,
  type MoverStatus,
  moverStatuses,
  riskStats,
  settlement,
  transactions,
  voters,
  wish,
} from './fixtures/finance-widgets.tsx'

const reais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
  })

/** Cards of a finance app for a dashboard: budget, cash flow, invoices, balance, goals and the money of a house. */
const meta = preview.meta({
  args: { onRetry: fn() },
  component: Widget,
  decorators: [
    (Story, { parameters }) => (
      <div
        className={
          parameters.dashboard
            ? 'mx-auto w-full max-w-7xl'
            : parameters.wide
              ? 'mx-auto w-full max-w-xl'
              : 'mx-auto w-full max-w-md'
        }
      >
        <Story />
      </div>
    ),
  ],
  parameters: { controls: financeControls, layout: 'padded' },
  title: 'Blocks/Widgets/Finance',
})

/** For how much of the budget is left, and which category is past its limit. */
export const FinanceWidget1 = meta.story({
  args: {
    children: (
      <>
        <Amount
          density="comfortable"
          format={{ currency: 'BRL', maximumFractionDigits: 0 }}
          label={financeWidget1Labels.totalLeft.replace(
            '{limit}',
            reais(budget.limit),
          )}
          value={budget.left}
        />
        <Stack gap="4" render={<ul />}>
          {budget.categories.map((category) => (
            <Stack
              align="center"
              direction="row"
              gap="3"
              key={category.id}
              render={<li />}
            >
              <IconFrame color="var(--primary)" shape="rounded">
                {category.icon}
              </IconFrame>
              <Stack className="min-w-0 flex-1">
                <Stack
                  align="baseline"
                  direction="row"
                  gap="3"
                  justify="between"
                >
                  <Text size="sm" truncate weight="medium">
                    {category.label}
                  </Text>
                  <Text
                    className="shrink-0 tabular-nums"
                    foreground={category.over ? 'destructive' : 'muted'}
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
                      .replace('{limit}', reais(category.limit))}
                  </Text>
                </Stack>
                <Gauge
                  aria-label={category.label}
                  max={category.limit}
                  tone={category.over ? 'destructive' : 'primary'}
                  value={category.spent}
                />
              </Stack>
            </Stack>
          ))}
        </Stack>
      </>
    ),
    labels: financeWidget1Labels,
    skeleton: (
      <Stack className="gap-5">
        <Stack gap="2" direction="row" align="end" wrap>
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-4 w-24" />
        </Stack>
        <Stack gap="4">
          {['a', 'b', 'c', 'd'].map((id) => (
            <Stack gap="2" key={id}>
              <Stack gap="3" direction="row" justify="between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </Stack>
              <Skeleton className="h-2 w-full rounded-full" />
            </Stack>
          ))}
        </Stack>
      </Stack>
    ),
    title: 'Orçamento do mês',
  },
  name: 'FinanceWidget1',
})

/** For what came in, what went out and the result, period by period. */
export const FinanceWidget2 = meta.story({
  args: {
    children: (
      <>
        <Amount
          density="comfortable"
          format={{ currency: 'BRL', maximumFractionDigits: 0 }}
          label={financeWidget2Labels.net}
          value={cashFlow.net}
        />
        <Stack gap="3">
          <BarChart
            ariaLabel="Fluxo de caixa"
            data={cashFlow.months}
            formatValue={reais}
            height={160}
            series={[
              {
                color: 'var(--chart-1)',
                id: 'income',
                label: financeWidget2Labels.income,
                value: (month) => month.income,
              },
              {
                color: 'var(--chart-2)',
                id: 'expenses',
                label: financeWidget2Labels.expenses,
                value: (month) => month.expenses,
              },
            ]}
            showValueAxis={false}
            x={(month) => month.label}
          />
          <ChartLegend
            className="justify-center"
            items={[
              {
                color: 'var(--chart-1)',
                id: 'income',
                label: financeWidget2Labels.income,
                value: reais(cashFlow.income),
              },
              {
                color: 'var(--chart-2)',
                id: 'expenses',
                label: financeWidget2Labels.expenses,
                value: reais(cashFlow.expenses),
              },
            ]}
          />
        </Stack>
      </>
    ),
    labels: financeWidget2Labels,
    skeleton: (
      <Stack className="gap-5">
        <Skeleton className="h-10 w-40 max-w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="mx-auto h-4 w-48 max-w-full" />
      </Stack>
    ),
    title: 'Fluxo de caixa',
  },
  name: 'FinanceWidget2',
})

/** For how much is still to receive, split by the status of the invoices. */
export const FinanceWidget3 = meta.story({
  args: {
    children: (
      <>
        <Amount
          density="comfortable"
          dimFraction
          format={{ currency: 'BRL' }}
          label={financeWidget3Labels.total}
          value={invoices.total}
        />
        <Stack
          className="min-w-0 gap-0.5"
          direction="row"
          gap="0"
          render={<ul />}
        >
          {invoices.statuses.map((part) => (
            <li
              className="flex flex-col"
              key={part.id}
              style={{ flex: `${part.value} 1 0%` }}
            >
              <div className="flex h-8 items-start border-border/40 border-s ps-2"></div>
              <div
                aria-hidden="true"
                className="h-7 rounded-md"
                style={{ backgroundColor: part.color }}
              />
              <span className="sr-only">
                {part.label}: {part.share}
              </span>
            </li>
          ))}
        </Stack>
        <Stack gap="3" render={<ul />}>
          {invoices.statuses.map((status) => (
            <Stack
              align="center"
              className="min-w-0"
              direction="row"
              gap="3"
              key={status.id}
              render={<li />}
            >
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: status.color }}
              />
              <Text className="min-w-0 flex-1" size="sm" truncate>
                {status.label}
                <Text
                  className="ms-2 tabular-nums"
                  foreground="muted"
                  size="xs"
                >
                  {financeWidget3Labels.count?.(status.count)}
                </Text>
              </Text>
              <Text className="shrink-0" weight="medium">
                <Amount format={{ currency: 'BRL' }} value={status.value} />
              </Text>
            </Stack>
          ))}
        </Stack>
      </>
    ),
    labels: financeWidget3Labels,
    skeleton: (
      <Stack className="gap-5">
        <Stack gap="2" direction="row" align="end" wrap>
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-4 w-24" />
        </Stack>
        <Skeleton className="h-7 w-full" />
        <Stack gap="3">
          {['a', 'b', 'c'].map((id) => (
            <Stack gap="3" direction="row" justify="between" key={id}>
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-16" />
            </Stack>
          ))}
        </Stack>
      </Stack>
    ),
    title: 'Faturas',
  },
  name: 'FinanceWidget3',
})

/** For how a market is divided, with the list of who leads it. */
export const FinanceWidget4 = meta.story({
  args: {
    children: (
      <>
        <Stack>
          <Stack
            className="min-w-0 gap-0.5"
            direction="row"
            gap="0"
            render={<ul />}
          >
            {marketShare.map((part) => (
              <li
                className="flex flex-col"
                key={part.id}
                style={{ flex: `${part.value} 1 0%` }}
              >
                <div className="flex h-8 items-start border-border/40 border-s ps-2">
                  <TrendIndicator
                    className="whitespace-nowrap pe-1"
                    format={{ style: 'percent' }}
                    value={part.change}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="h-7 rounded-md"
                  style={{ backgroundColor: part.color }}
                />
                <span className="sr-only">
                  {part.label}: {part.share}
                </span>
              </li>
            ))}
          </Stack>
          <Stack direction="row" gap="3" justify="between">
            <Text foreground="muted" size="xs">
              1 mai.
            </Text>
            <Text foreground="muted" size="xs">
              31 mai.
            </Text>
          </Stack>
        </Stack>
        <Stack
          className="divide-y divide-border/40"
          gap="0"
          render={<ul aria-label="Líderes de mercado" />}
        >
          {assets.map((asset) => (
            <Stack
              align="center"
              className="min-w-0 py-3 first:pt-0 last:pb-0"
              direction="row"
              gap="3"
              key={asset.id}
              render={<li />}
            >
              <IconFrame color={asset.color} shape="rounded">
                {asset.icon}
              </IconFrame>
              <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
                <Text foreground="muted" size="sm" truncate>
                  {asset.name}
                </Text>
                <Text
                  className="tabular-nums"
                  size="sm"
                  truncate
                  weight="semibold"
                >
                  {asset.value}
                </Text>
              </Stack>
              <Text
                className="shrink-0 self-end tabular-nums"
                foreground="muted"
                size="sm"
              >
                {asset.dayChange}
              </Text>
            </Stack>
          ))}
        </Stack>
      </>
    ),
    labels: financeWidget4Labels,
    skeleton: (
      <Stack className="gap-5">
        <Skeleton className="h-7 w-full" />
        <Stack gap="4">
          {['a', 'b'].map((id) => (
            <Stack gap="3" direction="row" align="center" key={id}>
              <Skeleton className="size-8 rounded-full" />
              <Stack className="flex-1 gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </Stack>
              <Skeleton className="h-4 w-16" />
            </Stack>
          ))}
        </Stack>
      </Stack>
    ),
    title: 'Líderes de mercado',
  },
  name: 'FinanceWidget4',
})

/** For where a score falls between the best and the worst. */
export const FinanceWidget5 = meta.story({
  args: {
    children: (
      <>
        <StatList stats={riskStats} />
        <Meter aria-label="Análise de risco" value={72}>
          <MeterTrack className="relative h-7 rounded-md bg-transparent bg-[repeating-linear-gradient(90deg,var(--border)_0_2px,transparent_2px_5px)]">
            <MeterIndicator className="block h-full rounded-md bg-success" />
          </MeterTrack>
          <MeterFooter className="gap-3">
            <Text foreground="muted" size="xs">
              {financeWidget5Labels.low}
            </Text>
            <Text foreground="muted" size="xs">
              {financeWidget5Labels.high}
            </Text>
          </MeterFooter>
        </Meter>
      </>
    ),
    labels: financeWidget5Labels,
    skeleton: (
      <Stack className="gap-5">
        <Stack gap="4" direction="row">
          {['a', 'b', 'c'].map((id) => (
            <Stack className="flex-1 gap-1.5" key={id}>
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-6 w-20" />
            </Stack>
          ))}
        </Stack>
        <Skeleton className="h-7 w-full" />
      </Stack>
    ),
    title: 'Análise de risco',
  },
  name: 'FinanceWidget5',
})

/** For the last money in and out of an account. */
export const FinanceWidget6 = meta.story({
  args: {
    children: (
      <Stack
        className="divide-y divide-border/40"
        gap="0"
        render={<ul aria-label="Transações recentes" />}
      >
        {transactions.map((transaction) => (
          <Stack
            align="center"
            className="min-w-0 py-3 first:pt-0 last:pb-0"
            direction="row"
            gap="3"
            key={transaction.id}
            render={<li />}
          >
            <IconFrame color="var(--primary)" shape="rounded">
              {transaction.icon}
            </IconFrame>
            <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
              <Text size="sm" truncate weight="medium">
                {transaction.name}
              </Text>
              <Text foreground="muted" size="xs" truncate>
                {transaction.meta}
              </Text>
            </Stack>
            <Stack align="end" className="shrink-0" gap="1">
              <Text
                className={
                  transaction.amount > 0 ? 'text-success-foreground' : undefined
                }
                size="sm"
                weight="semibold"
              >
                <Amount
                  format={{
                    currency: 'BRL',
                    signDisplay: transaction.amount > 0 ? 'always' : 'auto',
                  }}
                  value={transaction.amount}
                />
              </Text>
              {transaction.status ? (
                <Badge variant="secondary">{transaction.status}</Badge>
              ) : null}
            </Stack>
          </Stack>
        ))}
      </Stack>
    ),
    labels: financeWidget6Labels,
    skeleton: (
      <Stack gap="4">
        {['a', 'b', 'c', 'd'].map((id) => (
          <Stack gap="3" direction="row" align="center" key={id}>
            <Skeleton className="size-8 rounded-full" />
            <Stack className="flex-1 gap-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </Stack>
            <Skeleton className="h-4 w-16" />
          </Stack>
        ))}
      </Stack>
    ),
    title: 'Transações recentes',
  },
  name: 'FinanceWidget6',
})

/** For which assets moved the most, with a filter by status. */
export const FinanceWidget7 = meta.story({
  name: 'FinanceWidget7',
  parameters: { wide: true },
  render: function Render(args) {
    const [filter, setFilter] = useState<readonly MoverStatus[]>([])
    const shown = filter.length
      ? movers.filter((mover) => filter.includes(mover.status))
      : movers

    return (
      <Widget
        {...args}
        action={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={
                    filter.length
                      ? financeWidget7Labels.activeFilters(filter.length)
                      : financeWidget7Labels.filter
                  }
                  size={filter.length ? 'sm' : 'icon-sm'}
                  variant="ghost"
                />
              }
            >
              <FunnelSimpleIcon aria-hidden="true" />
              {filter.length ? (
                <Badge aria-hidden="true">{filter.length}</Badge>
              ) : null}
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuGroup>
                <MenuGroupLabel>
                  {financeWidget7Labels.columnStatus}
                </MenuGroupLabel>
                {(['live', 'delayed', 'halted'] as const).map((status) => (
                  <MenuCheckboxItem
                    checked={filter.includes(status)}
                    key={status}
                    onCheckedChange={(checked) =>
                      setFilter(
                        checked
                          ? [...filter, status]
                          : filter.filter((other) => other !== status),
                      )
                    }
                  >
                    {financeWidget7Labels.statuses[status]}
                  </MenuCheckboxItem>
                ))}
              </MenuGroup>
              <MenuSeparator />
              <MenuItem
                disabled={filter.length === 0}
                onClick={() => setFilter([])}
              >
                {financeWidget7Labels.clearFilters}
              </MenuItem>
            </MenuPopup>
          </Menu>
        }
        empty={
          shown.length
            ? undefined
            : {
                description: financeWidget7Labels.noResultDescription,
                kind: 'no-result',
                title: financeWidget7Labels.noResultTitle,
              }
        }
        labels={financeWidget7Labels}
        skeleton={
          <>
            <div className="grid grid-cols-4 gap-4 px-2.5 py-3">
              {['name', 'status', 'price', 'change'].map((id) => (
                <Skeleton className="h-3.5 w-16" key={id} />
              ))}
            </div>
            <div className="divide-y rounded-xl bg-muted px-2.5">
              {['a', 'b', 'c', 'd', 'e'].map((id) => (
                <div
                  className="grid grid-cols-4 items-center gap-4 py-2"
                  key={id}
                >
                  <Stack gap="3" direction="row" align="center">
                    <Skeleton className="size-6 shrink-0 rounded-md" />
                    <Skeleton className="h-4 w-24" />
                  </Stack>
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="ms-auto h-4 w-20" />
                  <Skeleton className="ms-auto h-4 w-14" />
                </div>
              ))}
            </div>
          </>
        }
        title={financeWidget7Labels.title}
      >
        <Table
          style={{ '--card': 'var(--muted)' } as CSSProperties}
          variant="card"
        >
          <TableCaption className="sr-only">
            {financeWidget7Labels.title}
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>{financeWidget7Labels.columnName}</TableHead>
              <TableHead>{financeWidget7Labels.columnStatus}</TableHead>
              <TableHead className="text-end">
                {financeWidget7Labels.columnPrice}
              </TableHead>
              <TableHead className="text-end">
                {financeWidget7Labels.columnChange}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((mover) => (
              <TableRow key={mover.id}>
                <TableCell>
                  <Stack align="center" direction="row" gap="3">
                    <IconFrame shape="rounded" size="sm">
                      <Text size="xs" weight="medium">
                        {mover.initials}
                      </Text>
                    </IconFrame>
                    <Text size="sm" weight="medium">
                      {mover.name}
                    </Text>
                  </Stack>
                </TableCell>
                <TableCell>
                  <StatusBadge status={moverStatuses[mover.status]}>
                    {financeWidget7Labels.statuses[mover.status]}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-end">
                  <Amount format={{ currency: 'BRL' }} value={mover.price} />
                </TableCell>
                <TableCell className="text-end">
                  <TrendIndicator
                    format={{ style: 'percent' }}
                    value={mover.change}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Widget>
    )
  },
})

/** For the balance of today and how it got here. */
export const FinanceWidget9 = meta.story({
  args: {
    children: (
      <>
        <Stack>
          <Amount
            density="comfortable"
            dimFraction
            format={{ currency: 'BRL' }}
            value={balance.value}
          />
          <Stack align="center" direction="row">
            <TrendIndicator
              format={{ style: 'percent' }}
              value={balance.change}
            />
            <Text foreground="muted" size="sm">
              nos últimos 6 meses
            </Text>
          </Stack>
        </Stack>
        <AreaChart
          ariaLabel="Saldo por mês"
          baseline="data"
          data={balance.months}
          formatValue={(value) =>
            formatAmount(value, { currency: 'BRL', locale: 'pt-BR' })
          }
          height={160}
          series={[
            {
              color: 'var(--chart-1)',
              id: 'balance',
              label: 'Saldo por mês',
              value: (month) => month.value,
            },
          ]}
          showValueAxis={false}
          x={(month) => month.label}
        />
      </>
    ),
    labels: financeWidget9Labels,
    skeleton: (
      <Stack className="gap-5">
        <Stack gap="2">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-6 w-48" />
        </Stack>
        <Skeleton className="h-40 w-full" />
      </Stack>
    ),
    title: 'Saldo total',
  },
  name: 'FinanceWidget9',
})

/** For the assets of a person and how each one moved in the period. */
export const FinanceWidget10 = meta.story({
  name: 'FinanceWidget10',
  render: function Render(args) {
    const [period, setPeriod] = useState<AssetPeriod>('24h')

    return (
      <Widget
        {...args}
        action={
          <WidgetPeriodToggle
            aria-label="Período"
            onValueChange={setPeriod}
            options={assetPeriods}
            value={period}
          />
        }
        labels={financeWidget10Labels}
        skeleton={
          <Stack gap="4">
            {['a', 'b', 'c'].map((id) => (
              <Stack gap="3" direction="row" align="center" key={id}>
                <Skeleton className="size-9 shrink-0 rounded-lg" />
                <Stack className="flex-1 gap-1.5">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </Stack>
                <Skeleton className="h-4 w-20" />
              </Stack>
            ))}
          </Stack>
        }
        title="Líderes de mercado"
      >
        <Stack
          className="divide-y divide-border/40"
          gap="0"
          render={<ul aria-label="Líderes de mercado" />}
        >
          {assets.map((asset) => (
            <Stack
              align="center"
              className="min-w-0 py-3 first:pt-0 last:pb-0"
              direction="row"
              gap="3"
              key={asset.id}
              render={<li />}
            >
              <IconFrame color={asset.color} shape="rounded">
                {asset.icon}
              </IconFrame>
              <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
                <Text foreground="muted" size="sm" truncate>
                  {asset.name}
                </Text>
                <Text
                  className="tabular-nums"
                  size="sm"
                  truncate
                  weight="semibold"
                >
                  {asset.value}
                </Text>
              </Stack>
              <TrendIndicator
                className="shrink-0"
                format={{ style: 'percent' }}
                value={assetChanges[period][asset.id]}
              />
            </Stack>
          ))}
        </Stack>
      </Widget>
    )
  },
})

/** For what is free to spend today, and the one bill that asks for an action. */
export const FinanceWidget11 = meta.story({
  args: {
    children: (
      <>
        <Stack gap="1">
          <Amount
            density="comfortable"
            format={{ currency: 'BRL', maximumFractionDigits: 0 }}
            value={freeToSpend.amount}
          />
          <Text render={<p />} size="sm">
            {financeWidget11Labels.perDay.other
              .replace('{amount}', reais(freeToSpend.perDay))
              .replace('{count}', String(freeToSpend.days))}
          </Text>
        </Stack>
        <Stack align="center" className="border-t pt-4" direction="row" gap="3">
          <IconFrame color="var(--primary)" shape="rounded">
            {freeToSpend.due.icon}
          </IconFrame>
          <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
            <Text render={<p />} size="sm" weight="medium">
              {freeToSpend.due.name}{' '}
              <Amount
                className="whitespace-nowrap"
                format={{ currency: 'BRL' }}
                value={freeToSpend.due.amount}
              />
            </Text>
            <Text className="text-warning-foreground" render={<p />} size="xs">
              {freeToSpend.due.note}
            </Text>
          </Stack>
          <Button
            aria-label={`${financeWidget11Labels.pay} ${freeToSpend.due.name}`}
            onClick={fn()}
            variant="outline"
          >
            {financeWidget11Labels.pay}
          </Button>
        </Stack>
      </>
    ),
    labels: financeWidget11Labels,
    skeleton: (
      <Stack gap="4">
        <Stack gap="2">
          <Skeleton className="h-10 w-40 max-w-full" />
          <Skeleton className="h-4 w-48 max-w-full" />
        </Stack>
        <Skeleton className="h-10 w-full" />
      </Stack>
    ),
    title: 'Livre até 31 de dezembro',
  },
  name: 'FinanceWidget11',
})

/** For where the money of the month goes, each part as tall as its amount. */
export const FinanceWidget12 = meta.story({
  args: {
    children: (
      <>
        <Amount
          density="comfortable"
          format={{ currency: 'BRL', maximumFractionDigits: 0 }}
          value={9800}
        />
        <Stack className="min-h-96" gap="1" render={<ul />}>
          {monthParts.map((part) => (
            <li
              className={`flex min-h-11 basis-0 items-center justify-between gap-4 rounded-lg px-4 ${part.highlighted ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}
              key={part.id}
              style={{ flexGrow: part.amount }}
            >
              <Text foreground="inherit" size="sm" truncate weight="medium">
                {part.label}
              </Text>
              <Text className="shrink-0" foreground="inherit" size="sm">
                <Amount
                  format={{ currency: 'BRL', maximumFractionDigits: 0 }}
                  value={part.amount}
                />
              </Text>
            </li>
          ))}
        </Stack>
      </>
    ),
    labels: financeWidget12Labels,
    skeleton: (
      <Stack gap="4">
        <Skeleton className="h-10 w-40 max-w-full" />
        <Stack gap="1">
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-11 w-full" />
        </Stack>
      </Stack>
    ),
    title: 'Para onde vai o dinheiro de dezembro',
  },
  name: 'FinanceWidget12',
})

/** For choosing when a goal ends and seeing what it asks for each month. */
export const FinanceWidget13 = meta.story({
  name: 'FinanceWidget13',
  render: function Render(args) {
    const [months, setMonths] = useState(8)
    const plan = goalPlans[months - 1] ?? goalPlans[0]
    const saved = financeWidget13Labels.saved
      .replace('{saved}', reais(goal.saved))
      .replace('{target}', reais(goal.target))

    return (
      <Widget
        {...args}
        labels={financeWidget13Labels}
        skeleton={
          <Stack gap="4">
            <Skeleton className="h-1.5 w-full" />
            <Stack gap="2">
              <Skeleton className="h-10 w-40 max-w-full" />
              <Skeleton className="h-4 w-56 max-w-full" />
            </Stack>
            <Skeleton className="h-9 w-full" />
          </Stack>
        }
        title="Viagem"
      >
        <Stack>
          <Text foreground="muted" render={<p />} size="sm">
            {saved}
          </Text>
          <Progress aria-label={saved} max={goal.target} value={goal.saved} />
        </Stack>
        <Stack gap="1" role="status">
          <Amount
            density="comfortable"
            format={{ currency: 'BRL', maximumFractionDigits: 0 }}
            value={plan.monthly}
          />
          <Text render={<p />} size="sm">
            {financeWidget13Labels.perMonth.replace(
              '{month}',
              formatDate(plan.endsOn, 'monthLong', { locale: 'pt-BR' }),
            )}
          </Text>
          <Text
            className={plan.over ? 'text-warning-foreground' : undefined}
            foreground="muted"
            render={<p />}
            size="sm"
          >
            {(plan.over
              ? financeWidget13Labels.over
              : financeWidget13Labels.fits
            )
              .replace('{amount}', reais(plan.over))
              .replace('{free}', reais(goal.free))}
          </Text>
        </Stack>
        <Stack className="border-t pt-4" gap="3">
          <Stack direction="row" gap="4" justify="between">
            <Text size="sm" weight="medium">
              {financeWidget13Labels.months}
            </Text>
            <Text className="tabular-nums" size="sm" weight="medium">
              {months}
            </Text>
          </Stack>
          <Slider
            getAriaLabel={() => financeWidget13Labels.months}
            max={goalPlans.length}
            min={1}
            onValueChange={(value) =>
              setMonths(typeof value === 'number' ? value : (value[0] ?? 1))
            }
            value={months}
          />
        </Stack>
        <Button>{financeWidget13Labels.save}</Button>
      </Widget>
    )
  },
})

/** For who pays whom to even out the expenses of a house. */
export const FinanceWidget14 = meta.story({
  args: {
    children: (
      <>
        <Stack align="center" direction="row" gap="4" justify="between">
          <Stack className="min-w-0" gap="1">
            <Amount
              density="comfortable"
              format={{ currency: 'BRL', maximumFractionDigits: 0 }}
              value={settlement.amount}
            />
            <Text size="sm">
              {financeWidget14Labels.transfer
                .replace('{from}', settlement.from.name)
                .replace('{to}', settlement.to.name)}
            </Text>
          </Stack>
          <Stack align="center" className="shrink-0" direction="row">
            <Avatar aria-hidden="true" size="lg">
              <AvatarFallback>{settlement.from.initials}</AvatarFallback>
            </Avatar>
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 text-muted-foreground rtl:rotate-180"
            />
            <Avatar aria-hidden="true" size="lg">
              <AvatarFallback>{settlement.to.initials}</AvatarFallback>
            </Avatar>
          </Stack>
        </Stack>
        <Stack className="border-t pt-4" gap="4" render={<ul />}>
          {settlement.people.map((person) => (
            <Stack key={person.id} render={<li />}>
              <Stack align="baseline" direction="row" gap="4" justify="between">
                <Text size="sm" truncate weight="medium">
                  {person.name}
                </Text>
                <Text foreground="muted" size="sm">
                  {financeWidget14Labels.paid
                    .replace('{paid}', reais(person.paid))
                    .replace('{share}', reais(person.share))}
                </Text>
              </Stack>
              <div
                aria-hidden="true"
                className="relative h-2 rounded-full bg-secondary"
              >
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${(person.paid / settlement.scale) * 100}%`,
                  }}
                />
                <span
                  className="-inset-y-1 -translate-x-1/2 absolute w-1 rounded-full border border-card bg-muted-foreground rtl:translate-x-1/2"
                  style={{
                    insetInlineStart: `${(person.share / settlement.scale) * 100}%`,
                  }}
                />
              </div>
            </Stack>
          ))}
        </Stack>
        <Button onClick={fn()}>{financeWidget14Labels.settle}</Button>
      </>
    ),
    labels: financeWidget14Labels,
    skeleton: (
      <Stack gap="4">
        <Skeleton className="h-10 w-48 max-w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
      </Stack>
    ),
    title: 'Acerto da casa em dezembro',
  },
  name: 'FinanceWidget14',
})

/** For how much each child still has, and the request that waits for an answer. */
export const FinanceWidget15 = meta.story({
  args: {
    children: (
      <>
        <Stack direction="row" gap="4" render={<ul />}>
          {allowances.map((person) => (
            <Stack
              className="min-w-0 flex-1"
              gap="3"
              key={person.id}
              render={<li />}
            >
              <div
                aria-hidden="true"
                className="flex h-20 items-end overflow-hidden rounded-lg bg-secondary"
              >
                <div
                  className="w-full rounded-lg bg-primary"
                  style={{ height: `${(person.left / person.total) * 100}%` }}
                />
              </div>
              <Stack align="center" direction="row">
                <Avatar aria-hidden="true">
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
                <Stack className="min-w-0" gap="0">
                  <Text size="sm" truncate>
                    {person.name}
                  </Text>
                  <Text leading="tight" size="lg" truncate weight="medium">
                    {reais(person.left)}{' '}
                    <Text foreground="muted" size="xs">
                      {financeWidget15Labels.of.replace(
                        '{total}',
                        reais(person.total),
                      )}
                    </Text>
                  </Text>
                </Stack>
              </Stack>
            </Stack>
          ))}
        </Stack>
        <Stack
          align="center"
          className="gap-x-4 gap-y-3 border-t pt-4"
          direction="row"
          justify="between"
          wrap
        >
          <Stack className="min-w-0 gap-0.5" gap="0">
            <Text render={<p />} size="sm" weight="medium">
              {financeWidget15Labels.asked
                .replace('{name}', allowanceRequest.name)
                .replace('{amount}', reais(allowanceRequest.amount))}
            </Text>
            <Text foreground="muted" render={<p />} size="xs">
              {allowanceRequest.reason}
            </Text>
          </Stack>
          <Stack direction="row">
            <Button onClick={fn()} variant="ghost">
              {financeWidget15Labels.decline}
            </Button>
            <Button onClick={fn()} variant="outline">
              {financeWidget15Labels.approve}
            </Button>
          </Stack>
        </Stack>
      </>
    ),
    labels: financeWidget15Labels,
    skeleton: (
      <Stack gap="4">
        <Stack gap="4" direction="row">
          <Skeleton className="h-40 flex-1" />
          <Skeleton className="h-40 flex-1" />
        </Stack>
        <Skeleton className="h-9 w-full" />
      </Stack>
    ),
    title: 'Mesadas',
  },
  name: 'FinanceWidget15',
})

/** For giving a category to each expense, one at a time. */
export const FinanceWidget16 = meta.story({
  name: 'FinanceWidget16',
  render: function Render(args) {
    const [answered, setAnswered] = useState(0)
    const [picked, setPicked] = useState<string>()
    const expense = expenses[answered]
    const after = expenses.length - answered - 1
    const category = picked ?? expense?.categoryId
    const answer = () => {
      setAnswered(answered + 1)
      setPicked(undefined)
    }

    return (
      <Widget
        {...args}
        empty={expense ? undefined : financeWidget16Labels.empty}
        labels={financeWidget16Labels}
        skeleton={
          <Stack gap="4">
            <Stack gap="2">
              <Skeleton className="h-10 w-36 max-w-full" />
              <Skeleton className="h-4 w-48 max-w-full" />
            </Stack>
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </Stack>
        }
        title="Gastos para organizar"
      >
        {expense ? (
          <>
            <Stack aria-live="polite" gap="1">
              <Amount
                density="comfortable"
                format={{ currency: 'BRL' }}
                value={expense.amount}
              />
              <Text render={<p />} size="sm" weight="medium">
                {expense.name}
              </Text>
              <Text foreground="muted" render={<p />} size="xs">
                {expense.note}
              </Text>
            </Stack>
            <ToggleGroup
              aria-label={financeWidget16Labels.category}
              className="flex-wrap gap-2"
              onValueChange={([value]) => {
                if (value) setPicked(value)
              }}
              value={category ? [category] : []}
            >
              {expenseCategories.map((option) => (
                <ToggleGroupItem
                  className="border-input data-pressed:border-primary [&_svg]:text-primary"
                  key={option.id}
                  value={option.id}
                >
                  {option.icon}
                  {option.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <Stack className="border-t pt-4" gap="3">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={answer}
                  variant={expense.shared === false ? 'default' : 'outline'}
                >
                  {financeWidget16Labels.mine}
                </Button>
                <Button
                  onClick={answer}
                  variant={expense.shared ? 'default' : 'outline'}
                >
                  {financeWidget16Labels.shared}
                </Button>
              </div>
              {after > 0 ? (
                <Text foreground="muted" render={<p />} size="xs">
                  {financeWidget16Labels.next[
                    after === 1 ? 'one' : 'other'
                  ].replace('{count}', String(after))}
                </Text>
              ) : null}
            </Stack>
          </>
        ) : null}
      </Widget>
    )
  },
})

/** For deciding together whether to buy one thing now. */
export const FinanceWidget17 = meta.story({
  args: {
    children: (
      <>
        <Stack gap="1">
          <Amount
            density="comfortable"
            format={{ currency: 'BRL', maximumFractionDigits: 0 }}
            value={wish.price}
          />
          <Text render={<p />} size="sm" weight="medium">
            {wish.name}
          </Text>
        </Stack>
        <Stack>
          <Meter
            getAriaValueText={() => reais(wish.free)}
            max={wish.price}
            value={wish.free}
          >
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
            <MeterFooter>
              <MeterLabel variant="caption">
                {financeWidget17Labels.free}
              </MeterLabel>
              <MeterValue variant="caption">
                {() => reais(wish.free)}
              </MeterValue>
            </MeterFooter>
          </Meter>
          <Text className="text-warning-foreground" render={<p />} size="sm">
            {financeWidget17Labels.short.replace(
              '{amount}',
              reais(wish.missing),
            )}
          </Text>
        </Stack>
        <StatList
          stats={[
            {
              id: 'saving',
              label: financeWidget17Labels.monthly.replace(
                '{amount}',
                reais(wish.saving.monthly),
              ),
              value: financeWidget17Labels.months.other.replace(
                '{count}',
                String(wish.saving.months),
              ),
            },
            {
              id: 'delay',
              label: financeWidget17Labels.delays.replace(
                '{goal}',
                wish.delay.goal,
              ),
              value: financeWidget17Labels.delay.other.replace(
                '{count}',
                String(wish.delay.months),
              ),
            },
          ]}
        />
        <Stack
          className="border-t pt-4"
          gap="3"
          render={<ul aria-label={financeWidget17Labels.votes} />}
        >
          {voters.map((voter) => (
            <Stack
              align="center"
              className="min-h-8"
              direction="row"
              gap="3"
              justify="between"
              key={voter.id}
              render={<li />}
            >
              <Stack align="center" className="min-w-0" direction="row">
                <Avatar aria-hidden="true">
                  <AvatarImage alt="" src={voter.avatarUrl} />
                  <AvatarFallback>{voter.initials}</AvatarFallback>
                </Avatar>
                <Text size="sm" truncate weight="medium">
                  {voter.name}
                </Text>
              </Stack>
              {voter.id === 'helena' ? (
                <ToggleGroup
                  aria-label={financeWidget17Labels.yourVote}
                  defaultValue={['for']}
                  size="sm"
                  variant="outline"
                >
                  <ToggleGroupItem value="for">
                    <ThumbsUpIcon aria-hidden="true" />
                    {financeWidget17Labels.for}
                  </ToggleGroupItem>
                  <ToggleGroupItem value="against">
                    <ThumbsDownIcon aria-hidden="true" />
                    {financeWidget17Labels.against}
                  </ToggleGroupItem>
                </ToggleGroup>
              ) : (
                <Text
                  className="flex shrink-0 items-center gap-1.5"
                  foreground={voter.vote ? 'base' : 'muted'}
                  size="sm"
                >
                  {voter.vote === 'for' ? (
                    <ThumbsUpIcon aria-hidden="true" className="size-4" />
                  ) : null}
                  {voter.vote === 'against' ? (
                    <ThumbsDownIcon aria-hidden="true" className="size-4" />
                  ) : null}
                  {voter.vote
                    ? financeWidget17Labels[voter.vote]
                    : financeWidget17Labels.notVoted}
                </Text>
              )}
            </Stack>
          ))}
        </Stack>
        <Stack className="border-t pt-4" direction="row" wrap>
          <Button onClick={fn()}>{financeWidget17Labels.buy}</Button>
          <Button onClick={fn()} variant="outline">
            {financeWidget17Labels.wait}
          </Button>
          <Button onClick={fn()} variant="outline">
            {financeWidget17Labels.toGoal}
          </Button>
          <Button onClick={fn()} variant="ghost">
            {financeWidget17Labels.drop}
          </Button>
        </Stack>
      </>
    ),
    labels: financeWidget17Labels,
    skeleton: (
      <Stack gap="4">
        <Skeleton className="h-10 w-48 max-w-full" />
        <Skeleton className="h-2 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-9 w-full" />
      </Stack>
    ),
    title: 'Comprar o sofá agora?',
  },
  name: 'FinanceWidget17',
})

/** For the days of a month that ended with money in or money out. */
export const FinanceWidget18 = meta.story({
  name: 'FinanceWidget18',
  parameters: { controls: { disable: true }, dashboard: true },
  render: function Render() {
    const [month, setMonth] = useState(financeWidget18Args.month)
    const widget = {
      labels: financeWidget18Labels,
      ...financeWidget18Args,
      month,
      onMonthChange: setMonth,
    }

    return (
      <div className="grid items-start gap-4 xl:grid-cols-4">
        <FinanceWidget18Block {...widget} className="xl:col-span-3" />
        <FinanceWidget18Block {...widget} title="Dia a dia" />
      </div>
    )
  },
})

/** For the bills of a month on the days they are paid. */
export const FinanceWidget19 = meta.story({
  name: 'FinanceWidget19',
  parameters: { controls: { disable: true }, dashboard: true },
  render: function Render() {
    const [month, setMonth] = useState(financeWidget19Args.month)
    const widget = {
      labels: financeWidget19Labels,
      ...financeWidget19Args,
      month,
      onMonthChange: setMonth,
    }

    return (
      <div className="grid items-start gap-4 xl:grid-cols-4">
        <FinanceWidget19Block {...widget} className="xl:col-span-3" />
        <FinanceWidget19Block {...widget} title="Contas do mês" />
      </div>
    )
  },
})
