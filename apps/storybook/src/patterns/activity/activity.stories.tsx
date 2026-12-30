import {
  ArrowUpIcon,
  AtIcon,
  FileTextIcon,
  PaperclipIcon,
} from '@phosphor-icons/react'
import {
  Activity,
  ActivityComment,
  type ActivityCommentEntry,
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
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  defaultActivityValue,
  useComposerContext,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityControls,
  brands,
  entries,
  entryActions,
  filterEntries,
  now,
  people,
  rafael,
  schema,
  timeZone,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    brands,
    entries,
    locale: 'pt-BR',
    now,
    onEntryAction: fn(),
    onValueChange: fn(),
    people,
    schema,
    timeZone,
  },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  parameters: {
    controls: activityControls,
  },
  subcomponents: {
    Activity,
    ActivityComment,
    ActivityComposer,
    ActivityComposerQuote,
    ActivityConnectorStatus,
    ActivityFilter,
    ActivityGroup,
    ActivityHeader,
    ActivityItem,
    ActivityReplies,
    ActivitySentence,
    ActivityTime,
  },
  tags: ['autodocs'],
  title: 'Patterns/Activity',
})

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label="Mencionar pessoa"
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

function CommentBody({ entry }: Readonly<{ entry: ActivityCommentEntry }>) {
  const [before, mention, after] = entry.body.split(/(@[\p{L} ]+?)(?=,)/u)
  return (
    <>
      <p>
        {before}
        {mention ? (
          <span className="font-medium text-info-foreground">{mention}</span>
        ) : null}
        {after}
      </p>
      <a
        className="mt-2 inline-flex h-7 max-w-full items-center gap-1.5 rounded-md bg-muted px-2 text-xs"
        href="#procuracao"
      >
        <FileTextIcon aria-hidden="true" className="size-3.5" />
        procuracao-assinada.pdf
        <span className="text-muted-foreground">· 248 KB</span>
      </a>
    </>
  )
}

export const Default = meta.story({
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(() => defaultActivityValue(args.schema))
    const visible = filterEntries(args.entries, value)
    return (
      <ActivityFeed
        {...args}
        composer={
          <ActivityComposer
            leading={
              <Avatar aria-hidden="true" size="sm">
                <AvatarImage alt="" src={rafael.imageUrl} />
                <AvatarFallback>RS</AvatarFallback>
              </Avatar>
            }
          >
            <Composer
              onSubmit={() => undefined}
              triggers={[{ character: '@', items: people }]}
            >
              <ComposerInput
                aria-label="Comentário"
                placeholder="Escreva um comentário. Use @ para mencionar."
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
                  <Button
                    aria-label="Anexar arquivo"
                    size="icon-sm"
                    variant="ghost"
                  >
                    <PaperclipIcon aria-hidden="true" />
                  </Button>
                  <MentionButton />
                </ComposerActionGroup>
                <ComposerActionGroup align="end">
                  <ComposerSubmit
                    render={
                      <Button aria-label="Comentar" size="icon">
                        <ArrowUpIcon aria-hidden="true" />
                      </Button>
                    }
                  />
                </ComposerActionGroup>
              </ComposerActions>
            </Composer>
          </ActivityComposer>
        }
        count={visible.length}
        entries={visible}
        entryActions={(entry) => entryActions[entry.id]}
        onValueChange={(next) => {
          setValue(next)
          onValueChange?.(next)
        }}
        renderBody={(entry) => <CommentBody entry={entry} />}
        value={value}
      />
    )
  },
})
