import { teamWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/team-widget'
import { StatList, StatusBadge, Widget } from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Grid } from '@tc96/primitives/grid'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { profile } from './fixtures/team-widgets.ts'

/** A card that introduces one person of a team. */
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
  title: 'Blocks/Widgets/Team',
})

/** For who a person is and whether they can take work, with a way to talk to them. */
export const TeamWidget1 = meta.story({
  args: {
    'aria-label': teamWidget1Labels.title,
    children: (
      <>
        <Stack align="center" gap="3">
          <Avatar size="xl">
            <AvatarFallback>{profile.initials}</AvatarFallback>
          </Avatar>
          <Stack className="gap-0.5" gap="0">
            <Text align="center" render={<h3 />} size="lg" weight="medium">
              {profile.name}
            </Text>
            <Text align="center" foreground="muted" render={<p />} size="sm">
              {profile.role}
            </Text>
          </Stack>
          <StatusBadge status="success">{profile.availability}</StatusBadge>
        </Stack>
        <StatList
          align="center"
          aria-label={teamWidget1Labels.stats}
          stats={profile.stats}
          variant="muted"
        />
        <Stack direction="row">
          <Button className="flex-1" onClick={fn()} size="sm" variant="outline">
            {teamWidget1Labels.message}
          </Button>
          <Button className="flex-1" onClick={fn()} size="sm">
            {teamWidget1Labels.follow}
          </Button>
        </Stack>
      </>
    ),
    labels: teamWidget1Labels,
    skeleton: (
      <Stack className="gap-5" gap="0">
        <Stack align="center" gap="3">
          <Skeleton className="size-12 rounded-full" />
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-24" />
        </Stack>
        <Grid className="rounded-lg bg-muted px-4 py-3" columns={3}>
          {['a', 'b', 'c'].map((id) => (
            <Stack align="center" gap="1" key={id}>
              <Skeleton className="h-5 w-10" />
              <Skeleton className="h-3 w-14" />
            </Stack>
          ))}
        </Grid>
        <Stack direction="row">
          <Skeleton className="h-8 flex-1" />
          <Skeleton className="h-8 flex-1" />
        </Stack>
      </Stack>
    ),
  },
  name: 'TeamWidget1',
})
