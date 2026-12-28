import { PlusIcon } from '@phosphor-icons/react'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { type ReactNode, useId } from 'react'
import { TeamCard } from './agent-teams-1-card'
import { AgentTeams1Skeleton } from './agent-teams-1-skeleton'
import { defaultAgentTeams1Labels } from './labels'
import type { AgentTeams1Props } from './types'

/** Grid of agent teams: each card has the name and purpose of the team, its lead, the other agents with their role, the active runs and a menu. A click on a card opens the team. Composes `Card`, `StatusBadge` and `StateSurface`; the number of columns follows the width of the container. Controlled: every gesture goes out by a callback, and what has no callback is not drawn. */
export function AgentTeams1({
  className,
  error = false,
  labels: labelsProp,
  onCreateTeam,
  onDeleteTeam,
  onEditTeam,
  onOpenTeam,
  onRetry,
  pending = false,
  teams,
}: Readonly<AgentTeams1Props>) {
  const labels = { ...defaultAgentTeams1Labels, ...labelsProp }
  const titleId = useId()
  const createButton = onCreateTeam ? (
    <Button onClick={onCreateTeam} size="sm">
      <PlusIcon aria-hidden="true" />
      {labels.create}
    </Button>
  ) : null
  const isEmpty = !pending && !error && teams.length === 0

  function content(): ReactNode {
    if (pending) return <AgentTeams1Skeleton label={labels.loading} />
    if (error)
      return (
        <StateSurface
          actions={
            onRetry ? (
              <Button onClick={onRetry} size="sm" variant="outline">
                {labels.retry}
              </Button>
            ) : undefined
          }
          description={labels.errorDescription}
          kind="error"
          title={labels.errorTitle}
        />
      )
    if (isEmpty)
      return (
        <StateSurface
          actions={createButton ?? undefined}
          description={labels.emptyDescription}
          kind="empty"
          title={labels.emptyTitle}
        />
      )
    return (
      <ul
        aria-labelledby={titleId}
        className="grid list-none gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3"
      >
        {teams.map((team) => (
          <li className="min-w-0" key={team.id}>
            <TeamCard
              labels={labels}
              onDeleteTeam={onDeleteTeam}
              onEditTeam={onEditTeam}
              onOpenTeam={onOpenTeam}
              team={team}
            />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <section
      aria-labelledby={titleId}
      className={cn('@container', className)}
      data-slot="agent-teams-1"
    >
      <Stack gap="4">
        <Stack
          align="center"
          className="min-h-8"
          direction="row"
          gap="3"
          justify="between"
          wrap
        >
          <Text
            family="heading"
            id={titleId}
            render={(heading) => <h2 {...heading} />}
            size="xl"
            weight="semibold"
          >
            {labels.title}
          </Text>
          {isEmpty ? null : createButton}
        </Stack>
        {content()}
      </Stack>
    </section>
  )
}
