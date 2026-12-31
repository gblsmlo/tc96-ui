import { DotsThreeIcon, PlusIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { agentTeams1Labels } from '@tc96/locales/pt-BR/blocks/ai-agents/agent-teams'
import { StatusBadge } from '@tc96/patterns'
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
import { Grid } from '@tc96/primitives/grid'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { agentTeams } from './fixtures/agent-teams-1.ts'

/** The teams of agents of a workspace: who leads each one, who works in it and what is running. */
const meta = preview.meta({
  component: Stack,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/AI & Agents/Agent Teams',
})

/** For a page that lists teams of agents, where a person opens, edits or creates one. */
export const AgentTeams1 = meta.story({
  args: {
    children: (
      <>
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
            id="agent-teams-title"
            render={<h2 />}
            size="xl"
            weight="semibold"
          >
            {agentTeams1Labels.title}
          </Text>
          <Button onClick={fn()} size="sm">
            <PlusIcon aria-hidden="true" />
            {agentTeams1Labels.create}
          </Button>
        </Stack>
        <Grid
          aria-labelledby="agent-teams-title"
          className="@2xl:grid-cols-2 @5xl:grid-cols-3"
          gap="4"
          render={<ul />}
        >
          {agentTeams.map((team) => (
            <li key={team.id}>
              <Card
                aria-labelledby={`${team.id}-title`}
                className="h-full"
                density="medium"
                render={<article />}
              >
                <CardHeader>
                  <CardTitle
                    className="min-w-0 leading-snug"
                    id={`${team.id}-title`}
                    render={<h3 />}
                  >
                    <button
                      className="block max-w-full cursor-pointer truncate text-start outline-none after:absolute after:inset-0 after:rounded-[calc(var(--card-radius,var(--radius-lg))-1px)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                      onClick={fn()}
                      type="button"
                    >
                      {team.name}
                    </button>
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {team.description}
                  </CardDescription>
                  <CardAction className="relative z-10">
                    <Menu>
                      <MenuTrigger
                        aria-label={agentTeams1Labels.menu(team.name)}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem onClick={fn()}>
                          {agentTeams1Labels.open}
                        </MenuItem>
                        <MenuItem onClick={fn()}>
                          {agentTeams1Labels.edit}
                        </MenuItem>
                        <MenuItem onClick={fn()} variant="destructive">
                          {agentTeams1Labels.delete}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  </CardAction>
                </CardHeader>
                <CardPanel>
                  <Stack
                    aria-label={agentTeams1Labels.agentsOf(team.name)}
                    gap="3"
                    render={<ul />}
                  >
                    <Stack
                      align="center"
                      direction="row"
                      gap="3"
                      render={<li />}
                    >
                      <Avatar aria-hidden="true">
                        <AvatarImage alt="" src={team.lead.avatar} />
                        <AvatarFallback>
                          {getInitials(team.lead.name)}
                        </AvatarFallback>
                      </Avatar>
                      <Text
                        className="min-w-0 flex-1"
                        size="sm"
                        truncate
                        weight="medium"
                      >
                        {team.lead.name}
                      </Text>
                      <Badge variant="outline">{agentTeams1Labels.lead}</Badge>
                    </Stack>
                    {team.members.map((member) => (
                      <Stack
                        align="center"
                        direction="row"
                        gap="3"
                        key={member.id}
                        render={<li />}
                      >
                        <Avatar aria-hidden="true">
                          <AvatarImage alt="" src={member.avatar} />
                          <AvatarFallback>
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                        <Text
                          className="min-w-0 flex-1"
                          size="sm"
                          truncate
                          weight="medium"
                        >
                          {member.name}
                        </Text>
                        <Text foreground="muted" size="sm" truncate>
                          {member.role}
                        </Text>
                      </Stack>
                    ))}
                    {team.hiddenAgents > 0 ? (
                      <Stack
                        align="center"
                        direction="row"
                        gap="3"
                        render={<li />}
                      >
                        <Avatar aria-hidden="true">
                          <AvatarFallback>{`+${team.hiddenAgents}`}</AvatarFallback>
                        </Avatar>
                        <Text foreground="muted" size="sm">
                          {agentTeams1Labels.moreAgents(team.hiddenAgents)}
                        </Text>
                      </Stack>
                    ) : null}
                  </Stack>
                </CardPanel>
                <CardFooter className="justify-between gap-3">
                  {team.activeRuns > 0 ? (
                    <StatusBadge status="run">
                      {agentTeams1Labels.activeRuns(
                        agentTeams1Labels.states.running,
                        team.activeRuns,
                      )}
                    </StatusBadge>
                  ) : (
                    <StatusBadge status="plan">
                      {agentTeams1Labels.states.idle}
                    </StatusBadge>
                  )}
                  <Text className="tabular-nums" foreground="muted" size="sm">
                    {agentTeams1Labels.agentCount(team.agentCount)}
                  </Text>
                </CardFooter>
              </Card>
            </li>
          ))}
        </Grid>
      </>
    ),
    className: '@container',
    gap: '4',
    render: <section aria-labelledby="agent-teams-title" />,
  },
  name: 'AgentTeams1',
})
