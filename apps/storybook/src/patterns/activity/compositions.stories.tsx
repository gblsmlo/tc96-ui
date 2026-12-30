import { ArrowUpIcon, AtIcon } from '@phosphor-icons/react'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  ActivityComposerQuote,
  ActivityFeed,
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
import { useRef, useState } from 'react'
import {
  ActivityCanvas,
  activityControls,
  brands,
  entryActions,
  filterEntries,
  now,
  people,
  rafael,
  replyAction,
  schema,
  threadEntries,
  timeZone,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    brands,
    entries: threadEntries,
    locale: 'pt-BR',
    now,
    people,
    schema,
    timeZone,
  },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  parameters: {
    controls: activityControls,
  },
  tags: ['!autodocs'],
  title: 'Patterns/Activity/Compositions',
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

/** For comments the user answers in place, each answer under its comment. */
export const Thread = meta.story({
  render: function Render(args) {
    const [value, setValue] = useState(() => defaultActivityValue(args.schema))
    const [quoted, setQuoted] = useState<ActivityCommentEntry>()
    const field = useRef<HTMLDivElement>(null)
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
            {quoted ? (
              <ActivityComposerQuote
                actor={quoted.actor.label}
                onRemove={() => setQuoted(undefined)}
                removeLabel="Remover citação"
              >
                {quoted.body}
              </ActivityComposerQuote>
            ) : null}
            <Composer
              onSubmit={() => setQuoted(undefined)}
              triggers={[{ character: '@', items: people }]}
            >
              <ComposerInput
                aria-label="Comentário"
                placeholder="Escreva um comentário. Use @ para mencionar."
                ref={field}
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
        entryActions={(entry) =>
          entry.kind === 'comment' ? [replyAction] : entryActions[entry.id]
        }
        onEntryAction={(entry) => {
          if (entry.kind !== 'comment') return
          setQuoted(entry)
          field.current?.focus()
        }}
        onValueChange={setValue}
        value={value}
      />
    )
  },
})
