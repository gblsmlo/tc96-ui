import { DotsThreeIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type ReactNode, useId } from 'react'
import type {
  AgentTeams1Agent,
  AgentTeams1Labels,
  AgentTeams1Props,
  AgentTeams1Team,
} from './types'

/** Rows under the lead; when the agents do not fit, the last row stands for the rest, so it never hides only one. */
const MEMBER_ROWS = 4

interface TeamCardProps extends Pick<
  AgentTeams1Props,
  'onDeleteTeam' | 'onEditTeam' | 'onOpenTeam'
> {
  labels: AgentTeams1Labels
  team: AgentTeams1Team
}

/** One team: its name and purpose, the lead, the first agents with their role, the active runs and the menu. */
export function TeamCard({
  labels,
  onDeleteTeam,
  onEditTeam,
  onOpenTeam,
  team,
}: Readonly<TeamCardProps>) {
  const titleId = useId()
  const members =
    team.members.length > MEMBER_ROWS
      ? team.members.slice(0, MEMBER_ROWS - 1)
      : team.members
  const hiddenCount = team.members.length - members.length
  const hasMenu = Boolean(onOpenTeam || onEditTeam || onDeleteTeam)

  return (
    <Card
      aria-labelledby={titleId}
      className="h-full"
      density="medium"
      render={<article />}
    >
      <CardHeader>
        <CardTitle
          className="min-w-0 leading-snug"
          id={titleId}
          render={(heading) => <h3 {...heading} />}
        >
          {onOpenTeam ? (
            <button
              className="block max-w-full cursor-pointer truncate text-start outline-none after:absolute after:inset-0 after:rounded-[calc(var(--card-radius,var(--radius-lg))-1px)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
              onClick={() => onOpenTeam(team.id)}
              type="button"
            >
              {team.name}
            </button>
          ) : (
            <span className="block truncate">{team.name}</span>
          )}
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {team.description}
        </CardDescription>
        {hasMenu ? (
          <CardAction className="relative z-10">
            <Menu>
              <MenuTrigger
                aria-label={labels.menu(team.name)}
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <DotsThreeIcon aria-hidden="true" />
              </MenuTrigger>
              <MenuPopup align="end">
                {onOpenTeam ? (
                  <MenuItem onClick={() => onOpenTeam(team.id)}>
                    {labels.open}
                  </MenuItem>
                ) : null}
                {onEditTeam ? (
                  <MenuItem onClick={() => onEditTeam(team.id)}>
                    {labels.edit}
                  </MenuItem>
                ) : null}
                {onDeleteTeam ? (
                  <MenuItem
                    onClick={() => onDeleteTeam(team.id)}
                    variant="destructive"
                  >
                    {labels.delete}
                  </MenuItem>
                ) : null}
              </MenuPopup>
            </Menu>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardPanel>
        <Stack aria-label={labels.agentsOf(team.name)} gap="3" render={<ul />}>
          <AgentRow
            agent={team.lead}
            detail={<Badge variant="outline">{labels.lead}</Badge>}
          />
          {members.map((member) => (
            <AgentRow
              agent={member}
              detail={
                <Text foreground="muted" size="sm" truncate>
                  {member.role}
                </Text>
              }
              key={member.id}
            />
          ))}
          {hiddenCount > 0 ? (
            <Stack align="center" direction="row" gap="3" render={<li />}>
              <Avatar aria-hidden="true">
                <AvatarFallback>{`+${hiddenCount}`}</AvatarFallback>
              </Avatar>
              <Text foreground="muted" size="sm">
                {labels.moreAgents(hiddenCount)}
              </Text>
            </Stack>
          ) : null}
        </Stack>
      </CardPanel>
      <CardFooter className="justify-between gap-3">
        {team.activeRuns > 0 ? (
          <StatusBadge status="run">
            {labels.activeRuns(labels.states.running, team.activeRuns)}
          </StatusBadge>
        ) : (
          <StatusBadge status="plan">{labels.states.idle}</StatusBadge>
        )}
        <Text className="tabular-nums" foreground="muted" size="sm">
          {labels.agentCount(team.members.length + 1)}
        </Text>
      </CardFooter>
    </Card>
  )
}

function AgentRow({
  agent,
  detail,
}: Readonly<{ agent: AgentTeams1Agent; detail: ReactNode }>) {
  return (
    <Stack align="center" direction="row" gap="3" render={<li />}>
      <Avatar aria-hidden="true">
        {agent.avatar ? <AvatarImage alt="" src={agent.avatar} /> : null}
        <AvatarFallback>{getInitials(agent.name)}</AvatarFallback>
      </Avatar>
      <Text className="min-w-0 flex-1" size="sm" truncate weight="medium">
        {agent.name}
      </Text>
      {detail}
    </Stack>
  )
}
