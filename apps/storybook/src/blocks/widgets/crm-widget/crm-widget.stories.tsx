import {
  ChatCircleIcon,
  DotsThreeIcon,
  FunnelSimpleIcon,
} from '@phosphor-icons/react'
import {
  crmWidget1Labels,
  crmWidget2Labels,
  crmWidget3Labels,
  crmWidget4Labels,
  crmWidget5Labels,
  crmWidget6Labels,
  crmWidget7Labels,
  crmWidget8Labels,
  crmWidget9Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/crm-widget'
import {
  Amount,
  BarChart,
  ChartLegend,
  List,
  StatList,
  StatusBadge,
  Widget,
  WidgetActivityEntries,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Gauge } from '@tc96/primitives/gauge'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { activityIcons, propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { activityClock, activityEntries } from './fixtures/activity-entries.ts'
import {
  contact,
  contactActions,
  contactAlert,
  contactDeals,
  contactStats,
  crmControls,
  deals,
  funnel,
  interactions,
  customer,
  relationshipDeals,
  relationshipStats,
  stages,
  stageStats,
} from './fixtures/crm-widgets.tsx'

const EmailIcon = propertyIcons.email
const PhoneIcon = propertyIcons.phone
const WhatsappIcon = activityIcons.whatsapp

/** Cards of a CRM for a dashboard or the page of a contact: activity, contact, deals, pipeline and relationship. */
const meta = preview.meta({
  args: {
    onRetry: fn(),
    skeleton: (
      <Stack gap="4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </Stack>
    ),
  },
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: crmControls,
    layout: 'padded',
  },
  title: 'Blocks/Widgets/CRM',
})

/** For what the team did last, on a dashboard. */
export const CrmWidget1 = meta.story({
  args: {
    children: (
      <WidgetActivityEntries
        aria-label={crmWidget1Labels.list}
        emptyLabel={crmWidget1Labels.empty}
        entries={activityEntries}
        now={activityClock.now}
        timeZone={activityClock.timeZone}
      />
    ),
    labels: crmWidget1Labels,
    title: 'Atividade recente',
  },
  name: 'CrmWidget1',
})

/** For who the contact is, how to reach them and what happened last. */
export const CrmWidget2 = meta.story({
  render: function Render(args) {
    const { property } = useVocabulary()

    return (
      <Widget {...args} aria-label={customer.name} labels={crmWidget2Labels}>
        <Stack direction="row" gap="3">
          <span className="flex shrink-0 self-start rounded-full border border-input bg-card">
            <Avatar aria-hidden="true" size="xl">
              <AvatarFallback>{customer.initials}</AvatarFallback>
            </Avatar>
          </span>
          <Stack className="min-w-0 flex-1" gap="1">
            <Text render={<h3 />} truncate weight="semibold">
              {customer.name}
            </Text>
            <Text foreground="muted" render={<p />} size="sm" truncate>
              {customer.jobTitle} · {customer.company}
            </Text>
            <Stack
              className="pt-1"
              direction="row"
              gap="1"
              render={<ul />}
              wrap
            >
              {customer.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="outline">{tag}</Badge>
                </li>
              ))}
            </Stack>
          </Stack>
        </Stack>
        <Stack direction="row" wrap>
          <Button
            render={<a href={`mailto:${customer.email}`} />}
            size="sm"
            variant="outline"
          >
            <EmailIcon aria-hidden="true" />
            {property.email}
          </Button>
          <Button
            render={<a href={`tel:${customer.phone}`} />}
            size="sm"
            variant="outline"
          >
            <PhoneIcon aria-hidden="true" />
            {crmWidget2Labels.phone}
          </Button>
          <Button
            render={
              <a
                href={`https://wa.me/${customer.phone.replace('+', '')}`}
                rel="noreferrer"
                target="_blank"
              />
            }
            size="sm"
            variant="outline"
          >
            <WhatsappIcon aria-hidden="true" />
            {crmWidget2Labels.whatsapp}
          </Button>
        </Stack>
        <Stack gap="3">
          <Text foreground="muted" render={<h4 />} size="sm">
            {crmWidget2Labels.activities}
          </Text>
          <WidgetActivityEntries
            aria-label={crmWidget2Labels.activities}
            emptyLabel={crmWidget2Labels.empty}
            entries={activityEntries}
            now={activityClock.now}
            timeZone={activityClock.timeZone}
          />
        </Stack>
      </Widget>
    )
  },
  name: 'CrmWidget2',
})

/** For the deals worth following, with their value and stage. */
export const CrmWidget3 = meta.story({
  args: {
    children: (
      <Stack
        className="divide-y divide-border/40"
        gap="0"
        render={<ul aria-label={crmWidget3Labels.list} />}
      >
        {deals.map((deal) => (
          <Stack
            align="center"
            className="py-3 first:pt-0 last:pb-0"
            direction="row"
            gap="3"
            key={deal.id}
            render={<li />}
          >
            <Stack className="min-w-0 flex-1" gap="1">
              <Text size="sm" truncate weight="medium">
                {deal.name}
              </Text>
              <Stack align="center" className="gap-1.5" gap="0" direction="row">
                <Text foreground="muted" size="xs" truncate>
                  {deal.company}
                </Text>
                <Text aria-hidden="true" foreground="muted" size="xs">
                  ·
                </Text>
                <Text className="shrink-0" foreground="muted" size="xs">
                  {deal.closing}
                </Text>
              </Stack>
            </Stack>
            <Stack align="end" className="shrink-0" gap="1">
              <Text size="xs" weight="medium">
                <Amount format={{ currency: 'BRL' }} value={deal.value} />
              </Text>
              <StatusBadge status={deal.stage.status}>
                {deal.stage.label}
              </StatusBadge>
            </Stack>
          </Stack>
        ))}
      </Stack>
    ),
    labels: crmWidget3Labels,
    title: 'Principais negócios',
  },
  name: 'CrmWidget3',
})

/** For how much money sits in each stage of the pipeline. The app sends the total. */
export const CrmWidget4 = meta.story({
  args: {
    children: (
      <>
        <Amount
          density="comfortable"
          dimFraction
          format={{ currency: 'BRL' }}
          label={crmWidget4Labels.total}
          value={funnel.total}
        />
        <Stack gap="4" render={<ol aria-label={crmWidget4Labels.list} />}>
          {funnel.stages.map((stage) => (
            <Stack key={stage.id} render={<li />}>
              <Stack align="baseline" direction="row" gap="3" justify="between">
                <Stack
                  align="baseline"
                  className="min-w-0 gap-1.5"
                  gap="0"
                  direction="row"
                >
                  <Text id={`stage-${stage.id}`} size="sm" truncate>
                    {stage.label}
                  </Text>
                  <Text foreground="muted" size="xs">
                    {crmWidget4Labels.count(stage.count)}
                  </Text>
                </Stack>
                <Text className="shrink-0" size="sm" weight="medium">
                  <Amount format={{ currency: 'BRL' }} value={stage.value} />
                </Text>
              </Stack>
              <Gauge
                aria-labelledby={`stage-${stage.id}`}
                color={stage.color}
                max={funnel.stages[0]?.value}
                value={stage.value}
              />
            </Stack>
          ))}
        </Stack>
      </>
    ),
    labels: crmWidget4Labels,
    title: 'Funil de vendas',
  },
  name: 'CrmWidget4',
})

/** For a contact and the deals open with them. */
export const CrmWidget5 = meta.story({
  args: {
    'aria-label': contact.name,
    children: (
      <Stack className="gap-5" gap="0">
        <Stack align="center" direction="row" gap="4">
          <Avatar aria-hidden="true" size="xl">
            <AvatarImage alt="" src={contact.avatarUrl} />
            <AvatarFallback>{contact.initials}</AvatarFallback>
          </Avatar>
          <Stack className="min-w-0 flex-1" gap="1">
            <Text leading="none" render={<h3 />} truncate weight="medium">
              {contact.name}
            </Text>
            <Text
              foreground="muted"
              leading="none"
              render={<p />}
              size="sm"
              truncate
            >
              {contact.email}
            </Text>
          </Stack>
        </Stack>
        <StatList
          align="center"
          aria-label={crmWidget5Labels.stats}
          stats={contactStats}
          variant="muted"
        />
        <Stack
          className="-my-3 divide-y divide-dashed"
          gap="0"
          render={<ul aria-label={crmWidget5Labels.items} />}
        >
          {contactDeals.map((deal) => (
            <li key={deal.id}>
              <List
                actions={
                  <Text size="sm" weight="medium">
                    <Amount
                      format={{ currency: 'BRL', maximumFractionDigits: 0 }}
                      value={deal.value}
                    />
                  </Text>
                }
                className="-mx-3 w-auto"
                icon={deal.icon}
                iconColor={deal.iconColor}
                title={
                  <Text size="sm" weight="normal">
                    {deal.label}
                  </Text>
                }
                variant="plain"
              />
            </li>
          ))}
        </Stack>
      </Stack>
    ),
    density: 'medium',
    labels: crmWidget5Labels,
  },
  name: 'CrmWidget5',
})

/** For a contact that waits for an answer: what is late, and the button that answers. */
export const CrmWidget6 = meta.story({
  args: {
    'aria-label': contact.name,
    children: (
      <Stack className="gap-5" gap="0">
        <Stack align="center" direction="row" gap="4">
          <Avatar aria-hidden="true" size="xl">
            <AvatarImage alt="" src={contact.avatarUrl} />
            <AvatarFallback>{contact.initials}</AvatarFallback>
          </Avatar>
          <Stack className="min-w-0 flex-1" gap="1">
            <Text leading="none" render={<h3 />} truncate weight="medium">
              {contact.name}
            </Text>
            <Text
              foreground="muted"
              leading="none"
              render={<p />}
              size="sm"
              truncate
            >
              {contact.email}
            </Text>
          </Stack>
          <StatusBadge className="self-start" status="warning">
            {contactAlert}
          </StatusBadge>
        </Stack>
        <StatList
          align="center"
          aria-label={crmWidget6Labels.stats}
          stats={contactStats}
          variant="muted"
        />
        <Stack
          className="-my-3 divide-y divide-dashed"
          gap="0"
          render={<ul aria-label={crmWidget6Labels.items} />}
        >
          {contactDeals.map((deal) => (
            <li key={deal.id}>
              <List
                actions={
                  <Text size="sm" weight="medium">
                    <Amount
                      format={{ currency: 'BRL', maximumFractionDigits: 0 }}
                      value={deal.value}
                    />
                  </Text>
                }
                className="-mx-3 w-auto"
                icon={deal.icon}
                iconColor={deal.iconColor}
                title={
                  <Text size="sm" weight="normal">
                    {deal.label}
                  </Text>
                }
                variant="plain"
              />
            </li>
          ))}
        </Stack>
        <Button onClick={fn()}>
          <ChatCircleIcon aria-hidden="true" />
          {crmWidget6Labels.action}
        </Button>
      </Stack>
    ),
    density: 'medium',
    labels: crmWidget6Labels,
  },
  name: 'CrmWidget6',
})

/** For the side of a page, where the contact reads as a profile and has commands. */
export const CrmWidget7 = meta.story({
  args: {
    'aria-label': contact.name,
    children: (
      <Stack className="gap-5" gap="0">
        <Stack align="center" className="relative" gap="3">
          <Avatar aria-hidden="true" size="xl">
            <AvatarImage alt="" src={contact.avatarUrl} />
            <AvatarFallback>{contact.initials}</AvatarFallback>
          </Avatar>
          <Stack align="center" gap="1">
            <Text leading="none" render={<h3 />} weight="medium">
              {contact.name}
            </Text>
            <Text foreground="muted" leading="none" render={<p />} size="sm">
              {contact.email}
            </Text>
          </Stack>
          <Stack
            align="center"
            className="absolute end-0 top-0"
            direction="row"
            gap="1"
          >
            <StatusBadge status="warning">{contactAlert}</StatusBadge>
            <Menu>
              <MenuTrigger
                render={
                  <Button
                    aria-label={crmWidget7Labels.more}
                    size="icon-sm"
                    variant="ghost"
                  />
                }
              >
                <DotsThreeIcon aria-hidden="true" weight="bold" />
              </MenuTrigger>
              <MenuPopup align="end">
                {contactActions.map((action) => (
                  <MenuItem key={action.id} onClick={fn()}>
                    {action.label}
                  </MenuItem>
                ))}
              </MenuPopup>
            </Menu>
          </Stack>
        </Stack>
        <StatList
          align="center"
          aria-label={crmWidget7Labels.stats}
          stats={contactStats}
          variant="muted"
        />
        <Stack
          className="-my-3 divide-y divide-dashed"
          gap="0"
          render={<ul aria-label={crmWidget7Labels.items} />}
        >
          {contactDeals.map((deal) => (
            <li key={deal.id}>
              <List
                actions={
                  <Text size="sm" weight="medium">
                    <Amount
                      format={{ currency: 'BRL', maximumFractionDigits: 0 }}
                      value={deal.value}
                    />
                  </Text>
                }
                className="-mx-3 w-auto"
                icon={deal.icon}
                iconColor={deal.iconColor}
                title={
                  <Text size="sm" weight="normal">
                    {deal.label}
                  </Text>
                }
                variant="plain"
              />
            </li>
          ))}
        </Stack>
        <Button onClick={fn()}>
          <ChatCircleIcon aria-hidden="true" />
          {crmWidget7Labels.action}
        </Button>
      </Stack>
    ),
    density: 'medium',
    labels: crmWidget7Labels,
  },
  name: 'CrmWidget7',
})

const kinds = [
  { color: 'var(--chart-1)', id: 'calls', label: crmWidget8Labels.calls },
  { color: 'var(--chart-2)', id: 'messages', label: crmWidget8Labels.messages },
  { color: 'var(--chart-3)', id: 'meetings', label: crmWidget8Labels.meetings },
  { color: 'var(--chart-4)', id: 'tasks', label: crmWidget8Labels.tasks },
] as const

/** For the page of a contact: how often the team talks to them, and the deals. */
export const CrmWidget8 = meta.story({
  render: function Render(args) {
    const { property, viewSettings } = useVocabulary()
    const [hidden, setHidden] = useState<readonly string[]>([])
    const shown = kinds.filter((kind) => !hidden.includes(kind.id))

    return (
      <Widget
        {...args}
        action={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={crmWidget8Labels.filter}
                  size="icon-sm"
                  variant="ghost"
                />
              }
            >
              <FunnelSimpleIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end">
              {kinds.map((kind) => (
                <MenuCheckboxItem
                  checked={!hidden.includes(kind.id)}
                  key={kind.id}
                  onCheckedChange={(checked) =>
                    setHidden(
                      checked
                        ? hidden.filter((id) => id !== kind.id)
                        : [...hidden, kind.id],
                    )
                  }
                >
                  {kind.label}
                </MenuCheckboxItem>
              ))}
              <MenuSeparator />
              <MenuItem
                disabled={hidden.length === 0}
                onClick={() => setHidden([])}
              >
                {viewSettings.clearFilters}
              </MenuItem>
            </MenuPopup>
          </Menu>
        }
        density="compact"
        labels={crmWidget8Labels}
        title="Relacionamento"
      >
        <Stack gap="3">
          <BarChart
            ariaLabel={crmWidget8Labels.chart}
            data={interactions}
            formatValue={String}
            height={160}
            series={shown.map(({ color, id, label }) => ({
              color,
              id,
              label,
              value: (month: (typeof interactions)[number]) => month[id],
            }))}
            showValueAxis={false}
            stacked
            x={(month) => month.label}
          />
          <ChartLegend items={shown} layout="row" />
        </Stack>
        <StatList
          align="center"
          aria-label={crmWidget8Labels.stats}
          stats={relationshipStats}
          variant="muted"
        />
        <Stack
          className="-my-3 divide-y divide-dashed"
          gap="0"
          render={<ul aria-label={crmWidget8Labels.items} />}
        >
          {relationshipDeals.map((deal) => (
            <li key={deal.id}>
              <List
                actions={
                  <Text size="sm" weight="medium">
                    <Amount
                      format={{ currency: 'BRL', maximumFractionDigits: 0 }}
                      value={deal.value}
                    />
                  </Text>
                }
                className="-mx-3 w-auto"
                icon={deal.icon}
                title={
                  <Text size="sm" weight="normal">
                    {deal.label}
                  </Text>
                }
                variant="plain"
              />
            </li>
          ))}
        </Stack>
        <Stack direction="row">
          <Button className="min-w-0 flex-1">
            <ChatCircleIcon aria-hidden="true" />
            {crmWidget8Labels.action}
          </Button>
          <Button
            aria-label={crmWidget8Labels.phone}
            render={<a href={`tel:${customer.phone}`} />}
            size="icon"
            variant="secondary"
          >
            <PhoneIcon aria-hidden="true" />
          </Button>
          <Button
            aria-label={crmWidget8Labels.whatsapp}
            render={
              <a
                href={`https://wa.me/${customer.phone.replace('+', '')}`}
                rel="noreferrer"
                target="_blank"
              />
            }
            size="icon"
            variant="secondary"
          >
            <WhatsappIcon aria-hidden="true" />
          </Button>
          <Button
            aria-label={property.email}
            render={<a href={`mailto:${customer.email}`} />}
            size="icon"
            variant="secondary"
          >
            <EmailIcon aria-hidden="true" />
          </Button>
        </Stack>
      </Widget>
    )
  },
  name: 'CrmWidget8',
})

/** For where one opportunity is in the pipeline, with the button that moves it. */
export const CrmWidget9 = meta.story({
  render: function Render(args) {
    const [current, setCurrent] = useState(3)
    const [won, setWon] = useState(false)
    const next = stages[current + 1]

    return (
      <Widget
        {...args}
        action={
          won ? (
            <StatusBadge status="success">{crmWidget9Labels.won}</StatusBadge>
          ) : (
            <StatusBadge status="warning">Fechamento atrasado</StatusBadge>
          )
        }
        density="compact"
        labels={crmWidget9Labels}
        title="Andamento"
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
              {stages[current]}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {crmWidget9Labels.position(current + 1, stages.length)}
            </Text>
          </Stack>
          <Stack
            direction="row"
            gap="1"
            render={<ol aria-label={crmWidget9Labels.stages} />}
          >
            {stages.map((stage, index) => (
              <li
                aria-current={index === current ? 'step' : undefined}
                className={`h-1.5 flex-1 rounded-full ${index > current ? 'bg-input' : won ? 'bg-success' : 'bg-primary'}`}
                key={stage}
              >
                <span className="sr-only">{stage}</span>
              </li>
            ))}
          </Stack>
        </Stack>
        <StatList align="center" stats={stageStats} variant="muted" />
        {won ? null : next ? (
          <Button onClick={() => setCurrent(current + 1)}>
            {crmWidget9Labels.advance(next)}
          </Button>
        ) : (
          <Button onClick={() => setWon(true)}>{crmWidget9Labels.win}</Button>
        )}
      </Widget>
    )
  },
  name: 'CrmWidget9',
})
