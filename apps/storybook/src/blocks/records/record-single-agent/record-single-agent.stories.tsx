import {
  ArrowSquareOutIcon,
  ChatCircleTextIcon,
  DotsThreeIcon,
  PencilSimpleIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  recordSingleAgent1Labels,
  recordSingleAgent1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-agent'
import {
  ActivityFeed,
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupItem,
  RecordGroupView,
  RecordProperties,
  SingleShell,
  SingleShellSections,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  activityNow,
  activitySchema,
  agentApps,
  agentDescription,
  agentIcons,
  agentImageUrl,
  agentOptions,
  agentProperties,
  agentRuns,
  agentSchema,
  agentTitle,
  executionOptions,
  executionSchema,
  executionValue,
  mcpServersItems,
  mcpServersSchema,
  moreActions,
  skillsItems,
  skillsSchema,
  startersItems,
  startersSchema,
} from './fixtures/record-single-agent-1.ts'

/** The whole page of one record: its properties, what waits for the person, the activity and, at the side, what is linked to it. */
const meta = preview.meta({
  component: SingleShell,
  decorators: [
    (Story) => (
      <Stack className="h-dvh" gap="0" render={<main />}>
        <ScrollArea className="min-h-0 flex-1">
          <Story />
        </ScrollArea>
      </Stack>
    ),
  ],
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
})

function AgentProperties() {
  const [value, setValue] = useState(agentProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={agentIcons}
      labelIcons={false}
      variant="plain"
      onValueChange={setValue}
      options={agentOptions}
      schema={agentSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function AgentExecution() {
  const [value, setValue] = useState(executionValue)
  return (
    <RecordGroupView
      icons={agentIcons}
      options={executionOptions}
      onValueChange={setValue}
      schema={executionSchema}
      value={value}
      variant="card"
    />
  )
}

/** For one AI agent: what it does, how it runs, what it can use and its last runs. */
export const RecordSingleAgent1 = meta.story({
  args: {
    'aria-label': agentTitle,
    children: (
      <>
        <AgentProperties />
        <Separator />
        <Text leading="relaxed" render={<p />}>
          {agentDescription}
        </Text>
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={false}
            icons={agentIcons}
            onItemOpen={fn()}
            schema={startersSchema}
            value={startersItems}
          />
          <ActivityFeed
            collapsible
            entries={agentRuns}
            entryActions={() => [
              {
                id: 'open',
                icon: ArrowSquareOutIcon,
                label: recordSingleAgent1Labels.openRun,
              },
            ]}
            footer={
              <Button onClick={fn()} size="sm" variant="secondary">
                {recordSingleAgent1Labels.loadMore}
              </Button>
            }
            icons={agentIcons}
            now={activityNow}
            onEntryAction={fn()}
            schema={activitySchema}
            timeZone="America/Sao_Paulo"
          />
        </SingleShellSections>
      </>
    ),
    header: (
      <Stack align="center" direction="row" gap="3" wrap>
        <Stack
          align="start"
          className="min-w-0 flex-1 basis-64"
          direction="row"
          gap="3"
        >
          <Avatar aria-hidden="true" size="xl">
            <AvatarImage alt="" src={agentImageUrl} />
            <AvatarFallback>{getInitials(agentTitle)}</AvatarFallback>
          </Avatar>
          <Text
            className="min-w-0 flex-1"
            family="heading"
            render={<h1 />}
            size="2xl"
            tracking="tight"
            weight="semibold"
          >
            {agentTitle}
          </Text>
        </Stack>
        <Stack align="center" direction="row" wrap>
          <Button onClick={fn()} size="sm" variant="outline">
            <PencilSimpleIcon aria-hidden="true" />
            {recordSingleAgent1Labels.edit}
          </Button>
          <Button onClick={fn()} size="sm">
            <ChatCircleTextIcon aria-hidden="true" />
            {recordSingleAgent1Labels.startConversation}
          </Button>
          <RecordGroupActionMenu
            icon={DotsThreeIcon}
            items={moreActions}
            label={recordSingleAgent1Labels.moreActions}
            onSelect={fn()}
          />
        </Stack>
      </Stack>
    ),
    sidebar: (
      <>
        <AgentExecution />
        <RecordGroupView
          icons={agentIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={skillsSchema}
          value={skillsItems}
          variant="card"
        />
        <RecordGroupView
          icons={agentIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={mcpServersSchema}
          value={mcpServersItems}
          variant="card"
        />
        <RecordGroup
          actions={
            <RecordGroupAction
              icon={PlusIcon}
              label={recordSingleAgent1Texts.groups.apps.labels.add}
              onClick={fn()}
            />
          }
          count={agentApps.length}
          title={recordSingleAgent1Texts.groups.apps.title}
          variant="card"
        >
          {agentApps.map((app) => (
            <RecordGroupItem
              key={app.id}
              leading={
                <img
                  alt=""
                  className="size-4 object-contain"
                  src={app.logoUrl}
                />
              }
              meta={app.text}
              onClick={fn()}
              title={app.title}
            />
          ))}
        </RecordGroup>
      </>
    ),
  },
  name: 'RecordSingleAgent1',
})
