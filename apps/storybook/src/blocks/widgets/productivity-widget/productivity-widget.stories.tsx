import { ptBR } from '@daypicker/react/locale'
import { CopyIcon, VideoCameraIcon } from '@phosphor-icons/react'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import {
  productivityWidget1Labels,
  productivityWidget2Labels,
  productivityWidget3Labels,
  productivityWidget4Labels,
  productivityWidget5Labels,
  productivityWidget6Labels,
  productivityWidget7Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/productivity-widget'
import { BarChart, StatList, TrendIndicator, Widget } from '@tc96/patterns'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Calendar } from '@tc96/primitives/calendar'
import { CardFooter } from '@tc96/primitives/card'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { Separator } from '@tc96/primitives/separator'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  agendaDay,
  agendaEvents,
  clocks,
  meeting,
  meetingActions,
  project,
  taskMonths,
  taskStats,
  upcomingEvent,
} from './fixtures/productivity-widgets.ts'

/** Cards for the day of a person: agenda, tasks, meetings and clocks. */
const meta = preview.meta({
  args: { onRetry: fn() },
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { include: ['density', 'variant', 'pending', 'error'] },
    layout: 'padded',
  },
  title: 'Blocks/Widgets/Productivity',
})

/** For the events of a day, picked on a calendar that marks the busy ones. */
export const ProductivityWidget1 = meta.story({
  name: 'ProductivityWidget1',
  render: function Render(args) {
    const [day, setDay] = useState(agendaDay)
    const events = agendaEvents.filter(
      (event) => event.date.toDateString() === day.toDateString(),
    )

    return (
      <Widget
        {...args}
        labels={productivityWidget1Labels}
        skeleton={
          <Stack className="gap-5" gap="0">
            <Skeleton className="h-72 w-full" />
            <Stack gap="4">
              {['a', 'b'].map((id) => (
                <Stack align="center" direction="row" gap="3" key={id}>
                  <Skeleton className="size-8 rounded-full" />
                  <Stack className="flex-1 gap-1.5" gap="0">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </Stack>
                  <Skeleton className="h-4 w-16" />
                </Stack>
              ))}
            </Stack>
          </Stack>
        }
        title="Agenda"
      >
        <Calendar
          className="w-full [&_table]:w-full [&_table]:table-fixed"
          classNames={{
            day: 'w-auto bg-muted p-0.5 in-[tr:first-child]:first:rounded-ss-xl in-[tr:first-child]:last:rounded-se-xl in-[tr:last-child]:first:rounded-es-xl in-[tr:last-child]:last:rounded-ee-xl',
            day_button: 'mx-auto not-in-data-selected:hover:bg-background',
            weekday: 'w-auto',
          }}
          dayShape="circle"
          defaultMonth={day}
          locale={ptBR}
          mode="single"
          modifiers={{ busy: agendaEvents.map((event) => event.date) }}
          modifiersClassNames={{
            busy: 'font-semibold underline underline-offset-4',
          }}
          onSelect={(date) => {
            if (date) setDay(date)
          }}
          selected={day}
        />
        {events.length ? (
          <Stack
            className="divide-y divide-border/40"
            gap="0"
            render={<ul aria-label={productivityWidget1Labels.list} />}
          >
            {events.map((event) => (
              <Stack
                align="center"
                className="py-3 first:pt-0 last:pb-0"
                direction="row"
                gap="3"
                key={event.id}
                render={<li />}
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: event.color }}
                />
                <Text
                  className="min-w-0 flex-1"
                  size="sm"
                  truncate
                  weight="medium"
                >
                  {event.title}
                </Text>
                <Text
                  className="shrink-0 tabular-nums"
                  foreground="muted"
                  size="xs"
                >
                  {event.time}
                </Text>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Text foreground="muted" render={<p />} size="sm">
            {productivityWidget1Labels.empty}
          </Text>
        )}
      </Widget>
    )
  },
})

/** For one project in short: what is left, how far it is and who works on it. */
export const ProductivityWidget2 = meta.story({
  args: {
    children: (
      <>
        <Stack
          className="gap-2.5"
          gap="0"
          render={<ul aria-label={productivityWidget2Labels.subtasks} />}
        >
          {project.subtasks.map((subtask) => (
            <Stack
              align="center"
              className="gap-2.5"
              direction="row"
              gap="0"
              key={subtask.id}
              render={<li />}
            >
              <Checkbox
                defaultChecked={subtask.done}
                id={`subtask-${subtask.id}`}
              />
              <Text
                className={subtask.done ? 'line-through' : undefined}
                foreground={subtask.done ? 'muted' : 'base'}
                render={
                  <label htmlFor={`subtask-${subtask.id}`}>
                    {subtask.label}
                  </label>
                }
                size="sm"
              />
            </Stack>
          ))}
        </Stack>
        <Stack>
          <Meter value={project.progress}>
            <Stack align="center" direction="row" gap="3" justify="between">
              <MeterLabel className="font-normal text-muted-foreground">
                {productivityWidget2Labels.progress}
              </MeterLabel>
              <MeterValue className="font-medium" />
            </Stack>
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
          <Stack direction="row" gap="3" justify="between">
            <Text foreground="muted" size="xs">
              {project.start}
            </Text>
            <Text foreground="muted" size="xs">
              {project.end}
            </Text>
          </Stack>
        </Stack>
        <Stack align="center" direction="row" gap="3" justify="between">
          <AvatarGroup aria-label="Pessoas" role="group">
            {project.people.map((person) => (
              <Avatar
                aria-label={person.name}
                key={person.id}
                role="img"
                title={person.name}
              >
                <AvatarImage alt="" src={person.avatarUrl} />
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount aria-label={project.otherPeople.names} role="img">
              +{project.otherPeople.count}
            </AvatarGroupCount>
          </AvatarGroup>
          <Stack
            className="gap-1.5"
            direction="row"
            gap="0"
            justify="end"
            render={<ul />}
            wrap
          >
            {project.tags.map((tag) => (
              <li key={tag}>
                <Badge variant="secondary">{tag}</Badge>
              </li>
            ))}
          </Stack>
        </Stack>
      </>
    ),
    description: 'Site responsivo de uma loja de roupas.',
    labels: productivityWidget2Labels,
    skeleton: (
      <Stack className="gap-5" gap="0">
        <Stack className="gap-2.5" gap="0">
          {['a', 'b', 'c', 'd'].map((id) => (
            <Stack
              align="center"
              className="gap-2.5"
              direction="row"
              gap="0"
              key={id}
            >
              <Skeleton className="size-4" />
              <Skeleton className="h-4 w-40" />
            </Stack>
          ))}
        </Stack>
        <Skeleton className="h-2 w-full rounded-full" />
        <Stack align="center" direction="row" gap="3" justify="between">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-5 w-28" />
        </Stack>
      </Stack>
    ),
    title: 'Site da loja',
  },
  name: 'ProductivityWidget2',
})

/** For how many tasks a team closed, month by month. */
export const ProductivityWidget3 = meta.story({
  args: {
    children: (
      <>
        <BarChart
          ariaLabel="Progresso das tarefas"
          data={taskMonths}
          formatValue={String}
          height={140}
          series={[
            {
              color: 'var(--chart-1)',
              id: 'tasks',
              label: 'Progresso das tarefas',
              value: (month) => month.value,
            },
          ]}
          showValueAxis={false}
          x={(month) => month.label}
        />
        <StatList stats={taskStats} variant="muted" />
      </>
    ),
    description: (
      <Stack align="center" direction="row">
        <TrendIndicator format={{ style: 'percent' }} value={0.12} />
        vs. trimestre anterior
      </Stack>
    ),
    labels: productivityWidget3Labels,
    skeleton: (
      <Stack className="gap-5" gap="0">
        <Skeleton className="h-36 w-full" />
        <Stack
          className="rounded-lg bg-muted px-4 py-3"
          direction="row"
          gap="4"
        >
          {['a', 'b', 'c'].map((id) => (
            <Stack className="flex-1 gap-1.5" gap="0" key={id}>
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-6 w-20" />
            </Stack>
          ))}
        </Stack>
      </Stack>
    ),
    title: 'Progresso das tarefas',
  },
  name: 'ProductivityWidget3',
})

/** For the next event of a person, with the way to join it. */
export const ProductivityWidget4 = meta.story({
  args: {
    children: (
      <>
        <Stack
          aria-label={`${upcomingEvent.start.time} – ${upcomingEvent.end.time}`}
          role="img"
        >
          <div className="relative h-12 overflow-hidden rounded-md bg-muted/40">
            {upcomingEvent.ticks.map((left) => (
              <span
                className="absolute inset-y-0 w-px bg-border"
                key={left}
                style={{ left }}
              />
            ))}
            <span
              className="absolute inset-y-1.5 rounded-md border border-info/40 bg-info/10 bg-[repeating-linear-gradient(90deg,var(--info)_0_1px,transparent_1px_8px)] opacity-80"
              style={{
                left: upcomingEvent.start.left,
                width: upcomingEvent.width,
              }}
            />
          </div>
          <div className="relative h-4 text-muted-foreground text-xs tabular-nums">
            <span className="absolute start-0 top-0">
              {upcomingEvent.window.start}
            </span>
            <span
              className="-translate-x-1/2 absolute top-0"
              style={{ left: upcomingEvent.start.left }}
            >
              {upcomingEvent.start.time}
            </span>
            <span
              className="-translate-x-1/2 absolute top-0"
              style={{ left: upcomingEvent.end.left }}
            >
              {upcomingEvent.end.time}
            </span>
            <span className="absolute end-0 top-0">
              {upcomingEvent.window.end}
            </span>
          </div>
        </Stack>
        <Stack align="center" direction="row" gap="3">
          <Stack className="min-w-0 flex-1 gap-0.5" gap="0">
            <Text
              className="underline-offset-4 hover:underline"
              render={
                <a href={upcomingEvent.link.href}>
                  {productivityWidget4Labels.join}
                </a>
              }
              size="sm"
              truncate
              weight="semibold"
            />
            <Stack align="center" className="min-w-0" direction="row" gap="1">
              <Text foreground="muted" size="sm" truncate>
                {upcomingEvent.link.text}
              </Text>
              <Button
                aria-label={productivityWidget4Labels.copy}
                onClick={() => void copyToClipboard(upcomingEvent.link.href)}
                size="icon-sm"
                variant="ghost"
              >
                <CopyIcon aria-hidden="true" />
              </Button>
            </Stack>
          </Stack>
          <IconFrame className="size-10" shape="rounded" size="lg">
            <VideoCameraIcon aria-hidden="true" />
          </IconFrame>
        </Stack>
      </>
    ),
    description: 'Em 30 minutos',
    labels: productivityWidget4Labels,
    skeleton: (
      <Stack className="gap-5" gap="0">
        <Skeleton className="h-12 w-full" />
        <Stack direction="row" gap="3" justify="between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="size-10" />
        </Stack>
      </Stack>
    ),
    title: 'Reunião com o time de produto',
  },
  name: 'ProductivityWidget4',
})

/** For the time where the other people of a team are. */
export const ProductivityWidget5 = meta.story({
  args: {
    'aria-label': productivityWidget5Labels.title,
    children: (
      <div className="grid auto-cols-fr grid-flow-col divide-x divide-border/40">
        {clocks.map((clock) => (
          <Stack className="min-w-0 px-5" gap="1" key={clock.id}>
            <Text
              className="whitespace-nowrap tabular-nums"
              leading="tight"
              render={<time />}
              size="3xl"
              tracking="tight"
              weight="medium"
            >
              {clock.hour}
              <Text foreground="muted" weight="medium">
                {clock.seconds}
              </Text>
            </Text>
            <Text size="sm" truncate>
              {clock.label}
            </Text>
            <Text foreground="muted" size="xs" truncate>
              {clock.weather}
            </Text>
          </Stack>
        ))}
      </div>
    ),
    labels: productivityWidget5Labels,
    skeleton: (
      <Grid className="gap-5" columns={2}>
        {['a', 'b'].map((id) => (
          <Stack className="gap-1.5" gap="0" key={id}>
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-4 w-16" />
          </Stack>
        ))}
      </Grid>
    ),
  },
  name: 'ProductivityWidget5',
})

/** For the next meeting of a person, with who goes and the button to join. */
export const ProductivityWidget6 = meta.story({
  args: {
    actions: meetingActions,
    actionsLabel: productivityWidget6Labels.more(meeting.title),
    children: (
      <>
        <Stack gap="3">
          <Stack align="start" direction="row" gap="3" justify="between">
            <Stack className="min-w-0 gap-0.5" gap="0">
              <Text render={<h3 />} truncate weight="medium">
                {meeting.title}
              </Text>
              <Text foreground="muted" render={<p />} size="sm">
                {meeting.time}
              </Text>
            </Stack>
            <Badge variant="secondary">{meeting.duration}</Badge>
          </Stack>
          <Text foreground="muted" render={<p />} size="sm">
            {meeting.description}
          </Text>
        </Stack>
        <div className="-mx-(--card-space) -mb-(--card-space)">
          <Separator />
          <CardFooter className="flex-wrap gap-3 px-5 py-3">
            <Button
              aria-label={productivityWidget6Labels.joinTo(meeting.title)}
              onClick={fn()}
              size="sm"
              variant="secondary"
            >
              <VideoCameraIcon />
              {productivityWidget6Labels.join}
            </Button>
            <Stack align="center" className="ms-auto" direction="row">
              <Badge variant="secondary">{meeting.tag}</Badge>
              <AvatarGroup
                aria-label={productivityWidget6Labels.people}
                role="group"
                size="sm"
              >
                {meeting.people.map((person) => (
                  <Avatar
                    aria-label={person.name}
                    key={person.id}
                    role="img"
                    title={person.name}
                  >
                    <AvatarImage alt="" src={person.avatarUrl} />
                    <AvatarFallback>{person.initials}</AvatarFallback>
                  </Avatar>
                ))}
                <AvatarGroupCount
                  aria-label={meeting.otherPeople.names}
                  role="img"
                >
                  +{meeting.otherPeople.count}
                </AvatarGroupCount>
              </AvatarGroup>
            </Stack>
          </CardFooter>
        </div>
      </>
    ),
    density: 'medium',
    labels: productivityWidget6Labels,
    onActionSelect: fn(),
    skeleton: (
      <Stack gap="3">
        <Skeleton className="h-5 w-48 max-w-full" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-5 w-36" />
      </Stack>
    ),
    title: productivityWidget6Labels.heading,
  },
  name: 'ProductivityWidget6',
})

/** For the same meeting, with the title on a frame around the card. */
export const ProductivityWidget7 = meta.story({
  args: {
    actions: meetingActions,
    actionsLabel: productivityWidget7Labels.more(meeting.title),
    children: (
      <>
        <Stack gap="3">
          <Stack align="start" direction="row" gap="3" justify="between">
            <Stack className="min-w-0 gap-0.5" gap="0">
              <Text render={<h3 />} truncate weight="medium">
                {meeting.title}
              </Text>
              <Text foreground="muted" render={<p />} size="sm">
                {meeting.time}
              </Text>
            </Stack>
            <Badge variant="secondary">{meeting.duration}</Badge>
          </Stack>
          <Text foreground="muted" render={<p />} size="sm">
            {meeting.description}
          </Text>
        </Stack>
        <div className="-mx-(--card-space) -mb-(--card-space)">
          <Separator />
          <CardFooter className="flex-wrap gap-3 px-5 py-3">
            <Button
              aria-label={productivityWidget7Labels.joinTo(meeting.title)}
              onClick={fn()}
              size="sm"
              variant="secondary"
            >
              <VideoCameraIcon />
              {productivityWidget7Labels.join}
            </Button>
            <Stack align="center" className="ms-auto" direction="row">
              <Badge variant="secondary">{meeting.tag}</Badge>
              <AvatarGroup
                aria-label={productivityWidget7Labels.people}
                role="group"
                size="sm"
              >
                {meeting.people.map((person) => (
                  <Avatar
                    aria-label={person.name}
                    key={person.id}
                    role="img"
                    title={person.name}
                  >
                    <AvatarImage alt="" src={person.avatarUrl} />
                    <AvatarFallback>{person.initials}</AvatarFallback>
                  </Avatar>
                ))}
                <AvatarGroupCount
                  aria-label={meeting.otherPeople.names}
                  role="img"
                >
                  +{meeting.otherPeople.count}
                </AvatarGroupCount>
              </AvatarGroup>
            </Stack>
          </CardFooter>
        </div>
      </>
    ),
    density: 'medium',
    labels: productivityWidget7Labels,
    onActionSelect: fn(),
    skeleton: (
      <Stack gap="3">
        <Skeleton className="h-5 w-48 max-w-full" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-5 w-36" />
      </Stack>
    ),
    title: productivityWidget7Labels.heading,
    variant: 'frame',
  },
  name: 'ProductivityWidget7',
})
