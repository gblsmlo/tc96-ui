import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Team1,
  type TeamMember,
  type Team1Props,
  teamCatalogsOf,
} from '@tc96/blocks/data/team/team-1'
import {
  Team2 as Team2Block,
  type Team2Props,
} from '@tc96/blocks/data/team/team-2'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { useMemo, useState } from 'react'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import type { CollectionScreenAction } from '../shared/collection-resource.ts'
import { storedStory } from '../shared/stored-story.ts'
import { members, membersFor } from './fixtures/team.ts'
import { teamWorkload } from './fixtures/team-2.ts'
import { membersResource, workloadResource } from './fixtures/team-api.ts'

import { team1Definition } from '@tc96/blocks/data/team/team-1'
import { withTexts } from '@tc96/core/texts'
import { team1Texts } from '@tc96/locales/pt-BR/blocks/data/team'

const team1DefinitionPtBr = withTexts(team1Definition, team1Texts)
type TeamStoryArgs = Omit<Team1Props, 'records'> & {
  /** Every member; the story filters, sorts and pages them as a server would. */
  members: readonly TeamMember[]
}

function TeamScreen({
  members: all,
  onAction,
  onStateChange,
  showPaused: firstShowPaused,
  ...props
}: TeamStoryArgs) {
  const [state, setState] = useState(() =>
    initialCollectionState(team1DefinitionPtBr),
  )
  const [showPaused, setShowPaused] = useState(firstShowPaused)
  const catalogs = useMemo(() => teamCatalogsOf(all), [all])
  const list = membersFor(all, state)
  const { page, pageSize } = state

  return (
    <Team1
      definition={team1DefinitionPtBr}
      locale="pt-BR"
      {...props}
      catalogs={catalogs}
      onAction={(action) => {
        onAction?.(action)
        if (action.type === 'event' && action.event === 'showPaused')
          setShowPaused(action.payload)
      }}
      onStateChange={(next, change) => {
        onStateChange?.(next, change)
        setState(next)
      }}
      pageCount={Math.max(1, Math.ceil(list.length / pageSize))}
      records={list.slice((page - 1) * pageSize, page * pageSize)}
      showPaused={showPaused}
      state={state}
      total={list.length}
    />
  )
}

const meta = {
  args: {
    members,
    onAction: fn(),
    onStateChange: fn(),
  },
  component: metaComponent<TeamStoryArgs>(Team1),
  parameters: {
    docs: {
      usage: `
import { Team1, teamCatalogsOf } from '@tc96/blocks/data/team/team-1'

export function TeamScreen({ members, state, onStateChange, onAction }) {
  return (
    <Team1
      catalogs={teamCatalogsOf(members.all)}
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={Math.ceil(members.total / state.pageSize)}
      records={members.page}
      state={state}
      total={members.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <TeamScreen locale="pt-BR" {...args} />,
  subcomponents: { Team2: metaComponent<Team2Props>(Team2Block) },
  title: 'Blocks/Data/Team',
} satisfies Meta<TeamStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

function StoredTeam({
  members: _members,
  onAction,
  showPaused: firstShowPaused,
  ...props
}: TeamStoryArgs) {
  const [showPaused, setShowPaused] = useState(firstShowPaused)
  return (
    <CollectionScreen
      locale="pt-BR"
      {...props}
      block={Team1}
      catalogs={memberCatalogs}
      onAction={(action: CollectionScreenAction) => {
        onAction?.(action as never)
        if (action.event === 'showPaused')
          setShowPaused(action.payload as boolean)
      }}
      resource={membersResource}
      showPaused={showPaused}
    />
  )
}

const memberCatalogs = teamCatalogsOf(members)

export const Default: Story = {
  ...storedStory(membersResource),
  name: 'Team1',
  render: (args) => <StoredTeam {...args} />,
}

export const Team2: StoryObj<Team2Props> = {
  ...storedStory(workloadResource),
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: teamWorkload,
  },
  name: 'Team2',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Team2Block}
      resource={workloadResource}
    />
  ),
}
