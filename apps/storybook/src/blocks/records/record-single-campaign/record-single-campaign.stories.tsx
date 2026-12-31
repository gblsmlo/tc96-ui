import { ArrowBendUpLeftIcon, ArrowUpIcon, AtIcon } from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import { campaignWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/campaign-widget'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
  Amount,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerValue,
  defaultActivityValue,
  getComposerText,
  RecordGroupItem,
  RecordGroupView,
  RecordProperties,
  SingleShell,
  SingleShellSections,
  StatList,
  useComposerContext,
  Widget,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type Ref, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  activityEntries,
  activityMentions,
  activityNow,
  activityPeople,
  activitySchema,
  activitySeenAt,
  activityViewer,
  budgetSchema,
  budgetValue,
  campaignDescription,
  campaignIcons,
  campaignNumbers,
  campaignProperties,
  campaignSchema,
  campaignTitle,
  destinationOptions,
  destinationSchema,
  destinationValue,
  detailsSchema,
  detailsValue,
  recordOptions,
  recordSchema,
  recordValue,
  structureItems,
  structureSchema,
} from './fixtures/record-single-campaign-1.ts'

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
    docs: { source: { inlineLimit: 500 } },
    layout: 'fullscreen',
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
})

const AmountIcon = propertyIcons.amount

function CampaignProperties() {
  const [value, setValue] = useState(campaignProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={campaignIcons}
      onValueChange={setValue}
      schema={campaignSchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function CampaignBudget() {
  const [value, setValue] = useState(budgetValue)
  return (
    <RecordGroupView
      onValueChange={setValue}
      schema={budgetSchema}
      value={value}
      variant="card"
    />
  )
}

function CampaignDestination() {
  const [value, setValue] = useState(destinationValue)
  return (
    <RecordGroupView
      options={destinationOptions}
      onValueChange={setValue}
      schema={destinationSchema}
      value={value}
      variant="card"
    />
  )
}

function CampaignDetails() {
  const [value, setValue] = useState(detailsValue)
  return (
    <RecordGroupView
      onValueChange={setValue}
      schema={detailsSchema}
      value={value}
      variant="card"
    />
  )
}

const focusField = (field: HTMLDivElement | null) => field?.focus()

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label={recordSingleLabels.mention}
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

interface CommentFieldProps {
  inputRef?: Ref<HTMLDivElement>
  label: string
  onSend: (body: string) => void
  placeholder: string
}

function CommentField({
  inputRef,
  label,
  onSend,
  placeholder,
}: Readonly<CommentFieldProps>) {
  const [draft, setDraft] = useState<ComposerValue>([])
  return (
    <Composer
      onSubmit={(value) => {
        const body = getComposerText(value).trim()
        if (!body) return
        setDraft([])
        onSend(body)
      }}
      onValueChange={setDraft}
      triggers={[{ character: '@', items: activityMentions }]}
      value={draft}
    >
      <ComposerInput
        aria-label={label}
        placeholder={placeholder}
        ref={inputRef}
      />
      <ComposerPopup>
        <ComposerList>
          {(item) => (
            <ComposerItem key={item.id} value={item}>
              {item.label}
            </ComposerItem>
          )}
        </ComposerList>
      </ComposerPopup>
      <ComposerActions>
        <ComposerActionGroup>
          <MentionButton />
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button aria-label={recordSingleLabels.commentSubmit} size="icon">
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}

const written = (id: string, body: string): ActivityCommentEntry => ({
  id,
  actor: activityViewer,
  at: activityNow.toISOString(),
  body,
  kind: 'comment',
})

function RecordActivity() {
  const [entries, setEntries] = useState(activityEntries)
  const [readIds, setReadIds] = useState<readonly string[]>([])
  const [seenAt, setSeenAt] = useState(activitySeenAt)
  const [view, setView] = useState<ActivityValue>(
    defaultActivityValue(activitySchema),
  )
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyTrigger = useRef<HTMLElement>(null)
  const { actor: actors = [], kind: kinds = [] } = view.filters
  const shown = entries.filter(
    (entry) =>
      (kinds.length === 0 || kinds.includes(entry.kind)) &&
      (actors.length === 0 ||
        ('actor' in entry &&
          'id' in entry.actor &&
          actors.includes(entry.actor.id))),
  )

  return (
    <ActivityFeed
      collapsible
      composer={
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true" size="sm">
              <AvatarImage alt="" src={activityViewer.imageUrl} />
              <AvatarFallback>
                {getInitials(activityViewer.label)}
              </AvatarFallback>
            </Avatar>
          }
        >
          <CommentField
            label={recordSingleLabels.comment}
            onSend={(body) =>
              setEntries((current) => [
                written(`comment-${current.length + 1}`, body),
                ...current,
              ])
            }
            placeholder={recordSingleLabels.commentPlaceholder}
          />
        </ActivityComposer>
      }
      defaultOpen={false}

      entries={view.sort === 'oldest' ? [...shown].reverse() : shown}
      entryActions={(entry) =>
        entry.kind === 'comment' && entries.some(({ id }) => id === entry.id)
          ? [
              {
                id: 'reply',
                icon: ArrowBendUpLeftIcon,
                label: recordSingleLabels.replyTo(entry.actor.label),
              },
            ]
          : undefined
      }
      now={activityNow}
      onEntryAction={(entry, _actionId, { trigger }) => {
        replyTrigger.current = trigger
        setReplyingTo(entry.id)
      }}
      onMarkEntryRead={({ id }) => setReadIds((current) => [...current, id])}
      onMarkRead={() => setSeenAt(activityNow.toISOString())}
      onValueChange={setView}
      people={activityPeople}
      readIds={readIds}
      renderReply={(comment) =>
        replyingTo === comment.id ? (
          <ActivityItem kind="comment" person={activityViewer}>
            <CommentField
              inputRef={focusField}
              label={recordSingleLabels.replyTo(comment.actor.label)}
              onSend={(body) => {
                setEntries((current) =>
                  current.map((entry) =>
                    entry.id === comment.id && entry.kind === 'comment'
                      ? {
                          ...entry,
                          replies: [
                            ...(entry.replies ?? []),
                            {
                              ...written(
                                `${entry.id}-${(entry.replies?.length ?? 0) + 1}`,
                                body,
                              ),
                              verb: 'respondeu',
                            },
                          ],
                        }
                      : entry,
                  ),
                )
                replyTrigger.current?.focus()
                setReplyingTo(undefined)
              }}
              placeholder={recordSingleLabels.replyPlaceholder}
            />
          </ActivityItem>
        ) : undefined
      }
      schema={activitySchema}
      seenAt={seenAt}
      timeZone="America/Sao_Paulo"
      value={view}
      viewerId={activityViewer.id}
    />
  )
}

/** For one campaign: its ad sets with their ads, its forms, its numbers and where it sends people. */
export const RecordSingleCampaign1 = meta.story({
  args: {
    'aria-label': campaignTitle,
    children: (
      <>
        <CampaignProperties />
        <Separator />
        <Text leading="relaxed" render={<p />}>
          {campaignDescription}
        </Text>
        <SingleShellSections>
          <RecordGroupView
            actionsAlign="start"
            chevron="start"
            count={false}
            icons={campaignIcons}
            onAdd={fn()}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={structureSchema}
            value={structureItems}
          />
          <RecordActivity />
        </SingleShellSections>
      </>
    ),
    header: (
      <Text
        family="heading"
        render={<h1 />}
        size="2xl"
        tracking="tight"
        weight="semibold"
      >
        {campaignTitle}
      </Text>
    ),
    sidebar: (
      <>
        <Widget
          density="compact"
          labels={campaignWidget1Labels}
          title={campaignWidget1Labels.title}
        >
          <StatList
            align="center"
            stats={[
              {
                id: 'leads',
                label: campaignWidget1Labels.leads,
                value: campaignNumbers.leads,
              },
              {
                id: 'contracts',
                label: campaignWidget1Labels.contracts,
                value: campaignNumbers.contracts,
              },
              {
                id: 'conversion',
                label: campaignWidget1Labels.conversion,
                value: (
                  <Amount
                    format={{ maximumFractionDigits: 1, style: 'percent' }}
                    value={campaignNumbers.conversion}
                  />
                ),
              },
            ]}
            variant="muted"
          />
          <Stack gap="1" render={<ul />}>
            {(['spend', 'costPerLead', 'costPerContract'] as const).map(
              (cost) => (
                <li key={cost}>
                  <RecordGroupItem
                    leading={<AmountIcon />}
                    title={campaignWidget1Labels[cost]}
                    trailing={
                      <Amount
                        format={{ currency: 'BRL' }}
                        value={campaignNumbers[cost]}
                      />
                    }
                  />
                </li>
              ),
            )}
          </Stack>
        </Widget>
        <CampaignDetails />
        <CampaignBudget />
        <CampaignDestination />
        <RecordGroupView
          defaultOpen={false}
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={recordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleCampaign1',
})
