import { WarningIcon } from '@phosphor-icons/react'
import { propertyToneClassName } from '@tc96/core/property-tone'
import {
  projectWidget1Labels,
  projectWidget2Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/project-widget'
import { StatusBadge, Widget } from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  milestones,
  milestoneStates,
  projectUpdate,
} from './fixtures/project-widgets.ts'

/** Cards for the page of a project: its last update and its next dates. */
const meta = preview.meta({
  args: { onRetry: fn() },
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { include: ['density', 'variant', 'pending', 'error'] },
    layout: 'padded',
  },
  title: 'Blocks/Widgets/Project',
})

/** For what the owner of a project last said about it, with a notice when the tasks say otherwise. */
export const ProjectWidget1 = meta.story({
  args: {
    children: (
      <>
        <Stack align="center" className="gap-x-3" direction="row" wrap>
          <StatusBadge status="success">
            {projectWidget1Labels.health['on-track']}
          </StatusBadge>
          <Stack align="center" className="min-w-0" direction="row">
            <Avatar aria-hidden="true" size="sm">
              <AvatarFallback>{projectUpdate.author.initials}</AvatarFallback>
            </Avatar>
            <Text size="sm" truncate>
              {projectUpdate.author.name}
            </Text>
            <Text className="shrink-0" foreground="muted" size="sm">
              {projectUpdate.posted}
            </Text>
          </Stack>
        </Stack>
        <Text
          className="whitespace-pre-line"
          leading="relaxed"
          render={<p />}
          size="sm"
        >
          {projectUpdate.text}
        </Text>
        <Stack align="start" direction="row">
          <WarningIcon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-warning-foreground"
          />
          <Text render={<p />} size="sm">
            {projectWidget1Labels.signal
              .replace('{health}', projectWidget1Labels.health['at-risk'])
              .replace('{reason}', projectUpdate.signal)}
          </Text>
        </Stack>
        <Stack className="rounded-lg border bg-muted/40 p-3" gap="1">
          <Text foreground="muted" render={<p />} size="xs">
            {projectWidget1Labels.decision}
          </Text>
          <Text render={<p />} size="sm" weight="medium">
            {projectUpdate.decision}
          </Text>
        </Stack>
      </>
    ),
    labels: projectWidget1Labels,
    skeleton: (
      <Stack gap="4">
        <Stack align="center" direction="row" gap="3">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="size-6 rounded-full" />
          <Skeleton className="h-4 w-32" />
        </Stack>
        <Stack>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </Stack>
        <Skeleton className="h-16 w-full rounded-lg" />
      </Stack>
    ),
    title: 'Aplicativo do cliente',
  },
  name: 'ProjectWidget1',
})

/** For the next dates of a project and, when one is stuck, who can clear it. */
export const ProjectWidget2 = meta.story({
  args: {
    children: (
      <Stack gap="0" render={<ol />}>
        {milestones.map((milestone, index) => {
          const { badge, icon: Icon, tone } = milestoneStates[milestone.state]
          return (
            <li
              className="relative grid grid-cols-[1.25rem_1fr] gap-x-3 pb-5 last:pb-0"
              key={milestone.id}
            >
              {index < milestones.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute start-2.5 top-6 bottom-1 w-px bg-border"
                />
              ) : null}
              <Icon
                aria-hidden="true"
                className={`mt-0.5 size-5 ${propertyToneClassName[tone]}`}
                weight={milestone.state === 'done' ? 'fill' : 'regular'}
              />
              <Stack className="min-w-0 gap-1.5" gap="0">
                <Stack
                  align="center"
                  className="gap-x-3 gap-y-1"
                  direction="row"
                  gap="0"
                  justify="between"
                  wrap
                >
                  <Button
                    className="-mx-px h-auto whitespace-normal text-start text-sm sm:h-auto"
                    onClick={fn()}
                    size="sm"
                    variant="link"
                  >
                    {milestone.label}
                  </Button>
                  {badge ? (
                    <StatusBadge status={badge}>
                      {projectWidget2Labels.state[milestone.state]}
                    </StatusBadge>
                  ) : (
                    <span className="sr-only">
                      {projectWidget2Labels.state[milestone.state]}
                    </span>
                  )}
                </Stack>
                <Text foreground="muted" render={<p />} size="xs">
                  {milestone.date}
                </Text>
                {milestone.blocker ? (
                  <Stack className="rounded-lg border bg-muted/40 p-3">
                    <Text render={<p />} size="sm">
                      {milestone.blocker.reason}
                    </Text>
                    <Stack align="center" direction="row" wrap>
                      <Avatar aria-hidden="true" size="sm">
                        <AvatarFallback>
                          {milestone.blocker.initials}
                        </AvatarFallback>
                      </Avatar>
                      <Text foreground="muted" size="sm">
                        {projectWidget2Labels.waiting.replace(
                          '{owner}',
                          milestone.blocker.owner,
                        )}
                      </Text>
                      <Text aria-hidden="true" foreground="muted" size="sm">
                        ·
                      </Text>
                      <Text
                        className="tabular-nums"
                        foreground="muted"
                        size="sm"
                      >
                        {projectWidget2Labels.days.other.replace(
                          '{count}',
                          String(milestone.blocker.days),
                        )}
                      </Text>
                    </Stack>
                  </Stack>
                ) : null}
              </Stack>
            </li>
          )
        })}
      </Stack>
    ),
    labels: projectWidget2Labels,
    skeleton: (
      <Stack>
        {['a', 'b', 'c'].map((id) => (
          <Stack
            align="center"
            className="rounded-lg border px-3 py-3"
            direction="row"
            gap="3"
            key={id}
          >
            <Skeleton className="size-8 shrink-0 rounded-md" />
            <Stack className="min-w-0 flex-1 gap-1.5" gap="0">
              <Skeleton className="h-4 w-36 max-w-full" />
              <Skeleton className="h-3.5 w-52 max-w-full" />
            </Stack>
            <Skeleton className="h-4 w-20 shrink-0" />
          </Stack>
        ))}
      </Stack>
    ),
    title: 'Próximos marcos',
  },
  name: 'ProjectWidget2',
})
