import { DotsThreeIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Activity,
  ActivityComment,
  ActivityComposer,
  ActivityComposerQuote,
  ActivityConnectorStatus,
  ActivityFeed,
  ActivityFilter,
  ActivityGroup,
  ActivityHeader,
  ActivityItem,
  ActivityReplies,
  ActivitySentence,
  ActivityTime,
  defaultActivityValue,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Textarea } from '@tc96/primitives/textarea'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  entries,
  FilterableFeed,
  iconButton,
  longDetail,
  NarrowActivityCanvas,
  now,
  people,
  schema,
  ThreadFeed,
  timeZone,
} from './activity-fixtures'

const meta = {
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/Layouts',
} satisfies Meta<typeof ActivityFeed>

export default meta

type Story = StoryObj<typeof meta>

/** Places the header, the days, the rows and the composer from the parts, without the feed. */
export const PartsNestedInAFeed: Story = {
  render: function Render() {
    const [value, setValue] = useState(defaultActivityValue(schema))
    return (
      <Activity>
        <ActivityHeader count={2} title="Atividade">
          <ActivityFilter
            onValueChange={setValue}
            people={people}
            schema={schema}
            value={value}
          />
        </ActivityHeader>
        <ActivityGroup label="Hoje">
          <ActivityItem
            kind="comment"
            leading={
              <Avatar aria-hidden="true">
                <AvatarFallback>MA</AvatarFallback>
              </Avatar>
            }
            replies={
              <ActivityReplies>
                <ActivityItem
                  kind="comment"
                  leading={
                    <Avatar aria-hidden="true">
                      <AvatarFallback>RS</AvatarFallback>
                    </Avatar>
                  }
                >
                  <ActivityComment
                    actor="Rafael Souza"
                    time={
                      <ActivityTime
                        locale="pt-BR"
                        at="2026-12-06T17:55:00.000Z"
                        now={now}
                        timeZone={timeZone}
                      />
                    }
                    verb="respondeu"
                  >
                    Revisado, pode protocolar.
                  </ActivityComment>
                </ActivityItem>
              </ActivityReplies>
            }
            trailing={iconButton(
              'Mais ações',
              <DotsThreeIcon aria-hidden="true" />,
            )}
          >
            <ActivityComment
              actor="Marina Alves"
              time={
                <ActivityTime
                  locale="pt-BR"
                  at="2026-12-06T17:48:00.000Z"
                  now={now}
                  timeZone={timeZone}
                />
              }
              verb="comentou"
            >
              Anexei a procuração assinada.
            </ActivityComment>
          </ActivityItem>
          <ActivityItem
            kind="connector"
            leading={
              <Avatar aria-hidden="true">
                <AvatarFallback>GM</AvatarFallback>
              </Avatar>
            }
          >
            <ActivitySentence
              actor="Gmail"
              object="Carlos Menezes"
              time={
                <ActivityTime
                  locale="pt-BR"
                  at="2026-12-06T17:20:00.000Z"
                  now={now}
                  timeZone={timeZone}
                />
              }
              verb="enviou e-mail para"
            />
            <ActivityConnectorStatus
              locale="pt-BR"
              detail={longDetail}
              schema={schema}
              state="sent"
            />
          </ActivityItem>
        </ActivityGroup>
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true">
              <AvatarFallback>RS</AvatarFallback>
            </Avatar>
          }
        >
          <ActivityComposerQuote actor="Marina Alves">
            Anexei a procuração assinada.
          </ActivityComposerQuote>
          <Textarea aria-label="Comentário" rows={2} />
        </ActivityComposer>
      </Activity>
    )
  },
}

/** Leaves the writing row off the end of the feed. */
export const WithoutComposer: Story = {}

/** Places a header action before the filter. */
export const ActionsBeforeFilter: Story = {
  args: {
    actions: (
      <Button size="sm" variant="ghost">
        Ver tudo
      </Button>
    ),
  },
}

/** Places the answers of a comment under it, with the reply action in the body. */
export const RepliesUnderComment: Story = {
  render: () => <ThreadFeed />,
}

/** Cuts a long connector detail on one line. */
export const TruncatedDetail: Story = {
  args: { entries: entries.slice(1, 2) },
  decorators: [NarrowActivityCanvas],
}

/** Leaves the day label off, so a time of another day carries the date. */
export const UnlabeledDayList: Story = {
  render: () => (
    <ActivityGroup>
      <ActivityItem kind="action">
        <ActivityTime
          locale="pt-BR"
          at="2026-12-06T17:48:00.000Z"
          now={now}
          timeZone={timeZone}
        />
      </ActivityItem>
      <ActivityItem kind="action">
        <ActivityTime
          locale="pt-BR"
          at="2026-12-05T21:20:00.000Z"
          now={now}
          timeZone={timeZone}
        />
      </ActivityItem>
    </ActivityGroup>
  ),
}
