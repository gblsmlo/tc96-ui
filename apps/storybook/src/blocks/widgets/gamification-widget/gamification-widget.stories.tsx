import {
  CheckIcon,
  ClockIcon,
  FireIcon,
  LockKeyIcon,
  StackIcon,
  TrophyIcon,
} from '@phosphor-icons/react'
import {
  gamificationWidget1Labels,
  gamificationWidget2Labels,
  gamificationWidget3Labels,
  gamificationWidget4Labels,
  gamificationWidget5Labels,
  gamificationWidget6Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/gamification-widget'
import { Amount, StatusBadge, Widget } from '@tc96/patterns'
import { Gauge, GaugeRing } from '@tc96/primitives/gauge'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  achievementCount,
  achievements,
  level,
  quests,
  streakDays,
  studyWeek,
} from './fixtures/gamification-widgets.tsx'

/** Cards that show progress as a game, for a study or habit app: achievements, level, quests and streak. */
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
  title: 'Blocks/Widgets/Gamification',
})

/** For the achievements of a person, the locked ones beside the ones already won. */
export const GamificationWidget1 = meta.story({
  args: {
    action: (
      <Text className="tabular-nums" foreground="muted" size="sm">
        {gamificationWidget1Labels.count(
          achievementCount.unlocked,
          achievementCount.total,
        )}
      </Text>
    ),
    children: (
      <Grid className="sm:grid-cols-3" columns={2} gap="4" render={<ul />}>
        {achievements.map((achievement) => (
          <Stack
            align="center"
            className="text-center"
            key={achievement.id}
            render={<li />}
          >
            {achievement.unlocked ? (
              <IconFrame
                color="var(--warning-foreground)"
                shape="rounded"
                size="xl"
              >
                {achievement.icon}
              </IconFrame>
            ) : (
              <IconFrame
                className="border border-input border-dashed text-muted-foreground"
                shape="rounded"
                size="xl"
                variant="plain"
              >
                <LockKeyIcon aria-hidden="true" />
              </IconFrame>
            )}
            <Text size="sm" weight="medium">
              {achievement.label}
            </Text>
            <Text foreground="muted" size="xs">
              {achievement.detail}
              {achievement.progress ? (
                <Text
                  className="block tabular-nums"
                  foreground="muted"
                  size="xs"
                >
                  {achievement.progress}
                </Text>
              ) : null}
            </Text>
            <span className="sr-only">
              {achievement.unlocked
                ? gamificationWidget1Labels.unlocked
                : gamificationWidget1Labels.locked}
            </span>
          </Stack>
        ))}
      </Grid>
    ),
    labels: gamificationWidget1Labels,
    skeleton: (
      <Grid className="sm:grid-cols-3" columns={2} gap="4">
        {['a', 'b', 'c', 'd', 'e', 'f'].map((id) => (
          <Stack align="center" key={id}>
            <Skeleton className="size-12 rounded-lg" />
            <Skeleton className="h-4 w-16" />
          </Stack>
        ))}
      </Grid>
    ),
    title: 'Conquistas',
  },
  name: 'GamificationWidget1',
})

/** For the level of a person and how much is left for the next one. */
export const GamificationWidget2 = meta.story({
  args: {
    children: (
      <Stack align="center" className="gap-5 sm:flex-row sm:gap-6" gap="0">
        <GaugeRing className="size-28" ratio={level.xp.ratio} strokeWidth={8}>
          <Text
            className="uppercase"
            foreground="muted"
            size="xs"
            tracking="widest"
          >
            {gamificationWidget2Labels.ring}
          </Text>
          <Amount
            density="comfortable"
            format={{ style: 'decimal' }}
            value={level.current}
          />
        </GaugeRing>
        <Stack className="w-full min-w-0 flex-1" gap="3">
          <Stack align="baseline" direction="row" gap="3" justify="between">
            <Text render={<p />} size="lg" tracking="tight" weight="semibold">
              {gamificationWidget2Labels.level(level.current)}
            </Text>
            <Text
              className="tabular-nums"
              foreground="muted"
              render={<p />}
              size="sm"
            >
              {gamificationWidget2Labels.total(level.xp.total)}
            </Text>
          </Stack>
          <Gauge
            aria-label={gamificationWidget2Labels.meter(level.next)}
            max={level.xp.target}
            value={level.xp.current}
          />
          <Text foreground="muted" render={<p />} size="sm">
            {gamificationWidget2Labels.remaining(
              level.xp.remaining,
              level.next,
            )}
          </Text>
        </Stack>
      </Stack>
    ),
    labels: gamificationWidget2Labels,
    skeleton: (
      <Stack align="center" className="gap-5 sm:flex-row sm:gap-6" gap="0">
        <Skeleton className="size-28 rounded-full" />
        <Stack className="w-full flex-1" gap="3">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-2 w-full rounded-full" />
          <Skeleton className="h-4 w-32" />
        </Stack>
      </Stack>
    ),
    title: 'Seu progresso',
  },
  name: 'GamificationWidget2',
})

/** For the foot of a study card: how many cards, when, and the score. */
export const GamificationWidget3 = meta.story({
  args: {
    children: (
      <Stack align="center" direction="row" gap="3" justify="between">
        <Stack
          align="center"
          className="min-w-0"
          direction="row"
          render={<ul />}
        >
          <li className="inline-flex min-w-0 items-center gap-1 whitespace-nowrap rounded-full bg-muted px-2.5 py-1 font-medium text-muted-foreground text-sm tabular-nums [&>svg]:size-4 [&>svg]:shrink-0">
            <StackIcon aria-hidden="true" />
            <Text foreground="inherit" size="sm" truncate weight="medium">
              24 cartões
            </Text>
          </li>
          <li className="inline-flex min-w-0 items-center gap-1 whitespace-nowrap rounded-full bg-muted px-2.5 py-1 font-medium text-muted-foreground text-sm tabular-nums [&>svg]:size-4 [&>svg]:shrink-0">
            <ClockIcon aria-hidden="true" />
            <Text foreground="inherit" size="sm" truncate weight="medium">
              há 2 dias
            </Text>
          </li>
        </Stack>
        <Text
          className="inline-flex shrink-0 items-center gap-2 tabular-nums"
          size="sm"
          weight="medium"
        >
          <GaugeRing className="size-7" ratio={0.86} strokeWidth={12} />
          86%
          <span className="sr-only"> de acerto</span>
        </Text>
      </Stack>
    ),
    density: 'compact',
    inlineState: true,
    labels: gamificationWidget3Labels,
    skeleton: (
      <>
        <Stack direction="row">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </Stack>
        <Skeleton className="h-7 w-16 rounded-full" />
      </>
    ),
  },
  name: 'GamificationWidget3',
})

/** For the progress of a person in one line, over the content of an app. */
export const GamificationWidget4 = meta.story({
  args: {
    'aria-label': gamificationWidget4Labels.title,
    children: (
      <Stack align="center" direction="row" gap="3">
        <GaugeRing className="size-10" ratio={level.xp.ratio}>
          <Text className="tabular-nums" size="sm" weight="semibold">
            {level.current}
          </Text>
        </GaugeRing>
        <Stack className="min-w-24 flex-1" gap="1">
          <Stack align="baseline" direction="row" justify="between">
            <Text size="xs" weight="medium">
              {gamificationWidget4Labels.level(level.current)}
            </Text>
            <Text className="tabular-nums" foreground="muted" size="xs">
              {level.xp.current}/{level.xp.target} XP
            </Text>
          </Stack>
          <Gauge
            aria-label={gamificationWidget4Labels.meter(level.next)}
            max={level.xp.target}
            value={level.xp.current}
          />
        </Stack>
        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-warning/15 px-2.5 py-1 font-medium text-sm tabular-nums [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-warning-foreground">
          <FireIcon aria-hidden="true" />
          {streakDays}
          <span className="sr-only">
            {' '}
            {gamificationWidget4Labels.streak(streakDays)}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-1 font-medium text-sm tabular-nums [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-primary">
          <TrophyIcon aria-hidden="true" />
          {achievementCount.unlocked}/{achievementCount.total}
          <span className="sr-only">
            {' '}
            {gamificationWidget4Labels.achievements}
          </span>
        </span>
      </Stack>
    ),
    density: 'compact',
    inlineState: true,
    labels: gamificationWidget4Labels,
    skeleton: (
      <>
        <Skeleton className="size-10 rounded-full" />
        <Stack className="flex-1 gap-1.5" gap="0">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-2 w-full rounded-full" />
        </Stack>
        <Skeleton className="h-7 w-12 rounded-full" />
      </>
    ),
  },
  name: 'GamificationWidget4',
})

/** For what a person still has to do, the open quests before the finished ones. */
export const GamificationWidget5 = meta.story({
  args: {
    action: (
      <Text className="tabular-nums" foreground="muted" size="sm">
        1 de 3
      </Text>
    ),
    children: (
      <Stack gap="4" render={<ul />}>
        {quests.map((quest) => (
          <Stack
            align="center"
            direction="row"
            gap="3"
            key={quest.id}
            render={<li />}
          >
            {quest.done ? (
              <IconFrame color="var(--success-foreground)" shape="rounded">
                <CheckIcon aria-hidden="true" />
              </IconFrame>
            ) : (
              <IconFrame shape="rounded">{quest.icon}</IconFrame>
            )}
            <Stack className="min-w-0 flex-1 gap-1.5" gap="0">
              <Stack align="baseline" direction="row" gap="3" justify="between">
                <Text
                  className={quest.done ? 'line-through' : undefined}
                  foreground={quest.done ? 'muted' : 'base'}
                  render={<p />}
                  size="sm"
                  truncate
                  weight="medium"
                >
                  {quest.label}
                </Text>
                {quest.progress ? (
                  <Text
                    className="shrink-0 tabular-nums"
                    foreground="muted"
                    size="xs"
                  >
                    {quest.progress.current}/{quest.progress.target}
                  </Text>
                ) : (
                  <StatusBadge status="success">
                    {gamificationWidget5Labels.done}
                  </StatusBadge>
                )}
              </Stack>
              {quest.progress ? (
                <Gauge
                  aria-label={quest.label}
                  max={quest.progress.target}
                  size="sm"
                  value={quest.progress.current}
                />
              ) : (
                <Text foreground="muted" render={<p />} size="xs">
                  {quest.detail}
                </Text>
              )}
            </Stack>
          </Stack>
        ))}
      </Stack>
    ),
    labels: gamificationWidget5Labels,
    skeleton: (
      <Stack gap="4">
        {['a', 'b', 'c'].map((id) => (
          <Stack align="center" direction="row" gap="3" key={id}>
            <Skeleton className="size-8 rounded-lg" />
            <Stack className="flex-1 gap-1.5" gap="0">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </Stack>
            <Skeleton className="h-4 w-16" />
          </Stack>
        ))}
      </Stack>
    ),
    title: 'Missões',
  },
  name: 'GamificationWidget5',
})

/** For how many days in a row a person studied, and which days of the week. */
export const GamificationWidget6 = meta.story({
  args: {
    children: (
      <>
        <Stack align="center" direction="row" gap="3">
          <IconFrame
            color="var(--warning-foreground)"
            shape="rounded"
            size="lg"
          >
            <FireIcon aria-hidden="true" />
          </IconFrame>
          <Stack className="gap-0.5" gap="0">
            <Amount
              density="comfortable"
              format={{ style: 'decimal' }}
              value={streakDays}
            />
            <Text foreground="muted" size="sm">
              {gamificationWidget6Labels.days(streakDays)}
            </Text>
          </Stack>
        </Stack>
        <Stack gap="3">
          <Text foreground="muted" render={<p />} size="xs">
            {gamificationWidget6Labels.week}
          </Text>
          <Grid
            className="grid-cols-7"
            render={<ol aria-label={gamificationWidget6Labels.list} />}
          >
            {studyWeek.map((day) => (
              <Stack
                align="center"
                className="gap-1.5"
                gap="0"
                key={day.id}
                render={<li />}
              >
                {day.active ? (
                  <IconFrame
                    className={
                      day.today
                        ? 'ring-2 ring-ring ring-offset-2 ring-offset-card'
                        : undefined
                    }
                    color="var(--warning-foreground)"
                    shape="rounded"
                  >
                    <FireIcon aria-hidden="true" />
                  </IconFrame>
                ) : (
                  <IconFrame
                    className="border border-input border-dashed text-muted-foreground"
                    shape="rounded"
                    variant="plain"
                  >
                    <FireIcon aria-hidden="true" className="opacity-40" />
                  </IconFrame>
                )}
                <Text foreground="muted" size="xs">
                  {day.label}
                </Text>
                <span className="sr-only">
                  {day.today ? `, ${gamificationWidget6Labels.today}` : ''}:{' '}
                  {day.active
                    ? gamificationWidget6Labels.active
                    : gamificationWidget6Labels.inactive}
                </span>
              </Stack>
            ))}
          </Grid>
        </Stack>
      </>
    ),
    labels: gamificationWidget6Labels,
    skeleton: (
      <Stack className="gap-5" gap="0">
        <Stack align="center" direction="row" gap="3">
          <Skeleton className="size-10 rounded-lg" />
          <Skeleton className="h-10 w-24" />
        </Stack>
        <Grid className="grid-cols-7">
          {['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((id) => (
            <Skeleton className="size-8 rounded-lg" key={id} />
          ))}
        </Grid>
      </Stack>
    ),
    title: 'Sequência',
  },
  name: 'GamificationWidget6',
})
